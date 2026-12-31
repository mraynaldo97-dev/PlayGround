(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ma="180",Gh=0,uc=1,Wh=2,Ll=1,Il=2,zn=3,ti=0,ke=1,hn=2,Jn=0,gi=1,yo=2,dc=3,fc=4,Xh=5,ui=100,qh=101,Yh=102,Zh=103,$h=104,Kh=200,Jh=201,jh=202,Qh=203,So=204,wo=205,tu=206,eu=207,nu=208,iu=209,su=210,ru=211,ou=212,au=213,cu=214,bo=0,Eo=1,To=2,ji=3,Ao=4,Ro=5,Co=6,Po=7,ya=0,lu=1,hu=2,jn=0,uu=1,du=2,fu=3,Dl=4,pu=5,mu=6,gu=7,Ul=300,Qi=301,ts=302,Lo=303,Io=304,Er=306,xr=1e3,pi=1001,Do=1002,en=1003,_u=1004,Os=1005,Sn=1006,Nr=1007,mi=1008,An=1009,Nl=1010,Fl=1011,Ts=1012,Sa=1013,xi=1014,wn=1015,Ns=1016,wa=1017,ba=1018,As=1020,zl=35902,Ol=35899,Bl=1021,kl=1022,xn=1023,Rs=1026,Cs=1027,Ea=1028,Ta=1029,Hl=1030,Aa=1031,Ra=1033,dr=33776,fr=33777,pr=33778,mr=33779,Uo=35840,No=35841,Fo=35842,zo=35843,Oo=36196,Bo=37492,ko=37496,Ho=37808,Vo=37809,Go=37810,Wo=37811,Xo=37812,qo=37813,Yo=37814,Zo=37815,$o=37816,Ko=37817,Jo=37818,jo=37819,Qo=37820,ta=37821,ea=36492,na=36494,ia=36495,sa=36283,ra=36284,oa=36285,aa=36286,xu=3200,vu=3201,Ca=0,Mu=1,On="",We="srgb",es="srgb-linear",vr="linear",fe="srgb",Ti=7680,pc=519,yu=512,Su=513,wu=514,Vl=515,bu=516,Eu=517,Tu=518,Au=519,mc=35044,Bs=35048,gc="300 es",bn=2e3,Mr=2001;class ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fr=Math.PI/180,ca=180/Math.PI;function rs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Ru(i,t){return(i%t+t)%t}function zr(i,t,e){return(1-e)*i+e*t}function ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==p||h!==g){let m=1-a;const f=c*d+l*p+h*g+u*_,w=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const A=Math.sqrt(y),E=Math.atan2(A,f*w);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}const v=a*w;if(c=c*m+d*v,l=l*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-a*p,t[e+2]=l*g+h*p+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Or.copy(this).projectOnVector(t),this.sub(Or)}reflect(t){return this.sub(Or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Or=new D,_c=new Bn;class Jt{constructor(t,e,n,s,r,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],w=s[1],y=s[4],v=s[7],A=s[2],E=s[5],R=s[8];return r[0]=o*_+a*w+c*A,r[3]=o*m+a*y+c*E,r[6]=o*f+a*v+c*R,r[1]=l*_+h*w+u*A,r[4]=l*m+h*y+u*E,r[7]=l*f+h*v+u*R,r[2]=d*_+p*w+g*A,r[5]=d*m+p*y+g*E,r[8]=d*f+p*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Br.makeScale(t,e)),this}rotate(t){return this.premultiply(Br.makeRotation(-t)),this}translate(t,e){return this.premultiply(Br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Br=new Jt;function Gl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cu(){const i=yr("canvas");return i.style.display="block",i}const xc={};function Ps(i){i in xc||(xc[i]=!0,console.warn(i))}function Pu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const vc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){const i={enabled:!0,workingColorSpace:es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[es]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:vc,fromXYZ:Mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:vc,fromXYZ:Mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}const re=Lu();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ai;class Iu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ai===void 0&&(Ai=yr("canvas")),Ai.width=t.width,Ai.height=t.height;const s=Ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ai}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=yr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Du=0;class Pa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kr(s[o].image)):r.push(kr(s[o]))}else r=kr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function kr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Iu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uu=0;const Hr=new D;class He extends ss{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=pi,s=pi,r=Sn,o=mi,a=xn,c=An,l=He.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=rs(),this.name="",this.source=new Pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hr).x}get height(){return this.source.getSize(Hr).y}get depth(){return this.source.getSize(Hr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xr:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xr:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Ul;He.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,s=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(p+1)/2,A=(f+1)/2,E=(h+d)/4,R=(u+_)/4,L=(g+m)/4;return y>v&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=R/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=L/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=L/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nu extends ss{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new He(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends Nu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wl extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fu extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),Hs.subVectors(this.max,hs),Ri.subVectors(t.a,hs),Ci.subVectors(t.b,hs),Pi.subVectors(t.c,hs),Vn.subVectors(Ci,Ri),Gn.subVectors(Pi,Ci),ii.subVectors(Ri,Pi);let e=[0,-Vn.z,Vn.y,0,-Gn.z,Gn.y,0,-ii.z,ii.y,Vn.z,0,-Vn.x,Gn.z,0,-Gn.x,ii.z,0,-ii.x,-Vn.y,Vn.x,0,-Gn.y,Gn.x,0,-ii.y,ii.x,0];return!Vr(e,Ri,Ci,Pi,Hs)||(e=[1,0,0,0,1,0,0,0,1],!Vr(e,Ri,Ci,Pi,Hs))?!1:(Vs.crossVectors(Vn,Gn),e=[Vs.x,Vs.y,Vs.z],Vr(e,Ri,Ci,Pi,Hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ln=[new D,new D,new D,new D,new D,new D,new D,new D],fn=new D,ks=new Si,Ri=new D,Ci=new D,Pi=new D,Vn=new D,Gn=new D,ii=new D,hs=new D,Hs=new D,Vs=new D,si=new D;function Vr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){si.fromArray(i,r);const a=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),c=t.dot(si),l=e.dot(si),h=n.dot(si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const zu=new Si,us=new D,Gr=new D;class os{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(Gr)),this.expandByPoint(us.copy(t.center).sub(Gr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const In=new D,Wr=new D,Gs=new D,Wn=new D,Xr=new D,Ws=new D,qr=new D;class Xl{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wr.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(Wr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Gs),a=Wn.dot(this.direction),c=-Wn.dot(Gs),l=Wn.lengthSq(),h=Math.abs(1-o*o);let u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wr).addScaledVector(Gs,d),p}intersectSphere(t,e){In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){Xr.subVectors(e,t),Ws.subVectors(n,t),qr.crossVectors(Xr,Ws);let o=this.direction.dot(qr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,t);const c=a*this.direction.dot(Ws.crossVectors(Wn,Ws));if(c<0)return null;const l=a*this.direction.dot(Xr.cross(Wn));if(l<0||c+l>o)return null;const h=-a*Wn.dot(qr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),o=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ou,t,Bu)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Xn.crossVectors(n,Je),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Xn.crossVectors(n,Je)),Xn.normalize(),Xs.crossVectors(Je,Xn),s[0]=Xn.x,s[4]=Xs.x,s[8]=Je.x,s[1]=Xn.y,s[5]=Xs.y,s[9]=Je.y,s[2]=Xn.z,s[6]=Xs.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],w=n[3],y=n[7],v=n[11],A=n[15],E=s[0],R=s[4],L=s[8],b=s[12],M=s[1],P=s[5],z=s[9],N=s[13],G=s[2],k=s[6],q=s[10],$=s[14],W=s[3],rt=s[7],lt=s[11],_t=s[15];return r[0]=o*E+a*M+c*G+l*W,r[4]=o*R+a*P+c*k+l*rt,r[8]=o*L+a*z+c*q+l*lt,r[12]=o*b+a*N+c*$+l*_t,r[1]=h*E+u*M+d*G+p*W,r[5]=h*R+u*P+d*k+p*rt,r[9]=h*L+u*z+d*q+p*lt,r[13]=h*b+u*N+d*$+p*_t,r[2]=g*E+_*M+m*G+f*W,r[6]=g*R+_*P+m*k+f*rt,r[10]=g*L+_*z+m*q+f*lt,r[14]=g*b+_*N+m*$+f*_t,r[3]=w*E+y*M+v*G+A*W,r[7]=w*R+y*P+v*k+A*rt,r[11]=w*L+y*z+v*q+A*lt,r[15]=w*b+y*N+v*$+A*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+_*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],w=u*m*l-_*d*l+_*c*p-a*m*p-u*c*f+a*d*f,y=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,v=h*_*l-g*u*l+g*a*p-o*_*p-h*a*f+o*u*f,A=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,E=e*w+n*y+s*v+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=w*R,t[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*R,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*f+n*c*f)*R,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*R,t[4]=y*R,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*f-e*c*f)*R,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*R,t[8]=v*R,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*f-e*u*f)*R,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*f+e*a*f)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*R,t[12]=A*R,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,_=o*h,m=o*u,f=a*u,w=c*l,y=c*h,v=c*u,A=n.x,E=n.y,R=n.z;return s[0]=(1-(_+f))*A,s[1]=(p+v)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(d+f))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(g+y)*R,s[9]=(m-w)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Li.set(s[0],s[1],s[2]).length();const o=Li.set(s[4],s[5],s[6]).length(),a=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);const l=1/r,h=1/o,u=1/a;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=bn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===bn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Mr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===bn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Mr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Li=new D,pn=new _e,Ou=new D(0,0,0),Bu=new D(1,1,1),Xn=new D,Xs=new D,Je=new D,yc=new _e,Sc=new Bn;class Ze{constructor(t=0,e=0,n=0,s=Ze.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ze.DEFAULT_ORDER="XYZ";class ql{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ku=0;const wc=new D,Ii=new Bn,Dn=new _e,qs=new D,ds=new D,Hu=new D,Vu=new Bn,bc=new D(1,0,0),Ec=new D(0,1,0),Tc=new D(0,0,1),Ac={type:"added"},Gu={type:"removed"},Di={type:"childadded",child:null},Yr={type:"childremoved",child:null};class Te extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new D,e=new Ze,n=new Bn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Jt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(bc,t)}rotateY(t){return this.rotateOnAxis(Ec,t)}rotateZ(t){return this.rotateOnAxis(Tc,t)}translateOnAxis(t,e){return wc.copy(t).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bc,t)}translateY(t){return this.translateOnAxis(Ec,t)}translateZ(t){return this.translateOnAxis(Tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ds,qs,this.up):Dn.lookAt(qs,ds,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ac),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gu),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ac),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,Hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Te.DEFAULT_UP=new D(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new D,Un=new D,Zr=new D,Nn=new D,Ui=new D,Ni=new D,Rc=new D,$r=new D,Kr=new D,Jr=new D,jr=new pe,Qr=new pe,to=new pe;class _n{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),Un.subVectors(n,e),Zr.subVectors(t,e);const o=mn.dot(mn),a=mn.dot(Un),c=mn.dot(Zr),l=Un.dot(Un),h=Un.dot(Zr),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(o,Nn.y),c.addScaledVector(a,Nn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return jr.setScalar(0),Qr.setScalar(0),to.setScalar(0),jr.fromBufferAttribute(t,e),Qr.fromBufferAttribute(t,n),to.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jr,r.x),o.addScaledVector(Qr,r.y),o.addScaledVector(to,r.z),o}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Un.subVectors(t,e),mn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),mn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ui.subVectors(s,n),Ni.subVectors(r,n),$r.subVectors(t,n);const c=Ui.dot($r),l=Ni.dot($r);if(c<=0&&l<=0)return e.copy(n);Kr.subVectors(t,s);const h=Ui.dot(Kr),u=Ni.dot(Kr);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ui,o);Jr.subVectors(t,r);const p=Ui.dot(Jr),g=Ni.dot(Jr);if(g>=0&&p<=g)return e.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ni,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Rc.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Rc,a);const f=1/(m+_+d);return o=_*f,a=d*f,e.copy(n).addScaledVector(Ui,o).addScaledVector(Ni,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Ru(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=eo(o,r,t+1/3),this.g=eo(o,r,t),this.b=eo(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){const n=Yl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return re.workingToColorSpace(ze.copy(this),t),Math.round(ee(ze.r*255,0,255))*65536+Math.round(ee(ze.g*255,0,255))*256+Math.round(ee(ze.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=We){re.workingToColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(Ys);const n=zr(qn.h,Ys.h,e),s=zr(qn.s,Ys.s,e),r=zr(qn.l,Ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Xt;Xt.NAMES=Yl;let Wu=0;class wi extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=gi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=wo,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==So&&(n.blendSrc=this.blendSrc),this.blendDst!==wo&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Mi extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new D,Zs=new vt;let Xu=0;class we{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mc&&(t.usage=this.usage),t}}class Zl extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $l extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}}let qu=0;const an=new _e,no=new Te,Fi=new D,je=new Si,fs=new Si,Ne=new D;class Ie extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gl(t)?$l:Zl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(je.min,fs.min),je.expandByPoint(Ne),Ne.addVectors(je.max,fs.max),je.expandByPoint(Ne)):(je.expandByPoint(fs.min),je.expandByPoint(fs.max))}je.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ne.fromBufferAttribute(a,l),c&&(Fi.fromBufferAttribute(t,l),Ne.add(Fi)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new D,c[L]=new D;const l=new D,h=new D,u=new D,d=new vt,p=new vt,g=new vt,_=new D,m=new D;function f(L,b,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[L].add(_),a[b].add(_),a[M].add(_),c[L].add(m),c[b].add(m),c[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,b=w.length;L<b;++L){const M=w[L],P=M.start,z=M.count;for(let N=P,G=P+z;N<G;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new D,v=new D,A=new D,E=new D;function R(L){A.fromBufferAttribute(s,L),E.copy(A);const b=a[L];y.copy(b),y.sub(A.multiplyScalar(A.dot(b))).normalize(),v.crossVectors(E,b);const P=v.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,P)}for(let L=0,b=w.length;L<b;++L){const M=w[L],P=M.start,z=M.count;for(let N=P,G=P+z;N<G;N+=3)R(t.getX(N+0)),R(t.getX(N+1)),R(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new we(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cc=new _e,ri=new Xl,$s=new os,Pc=new D,Ks=new D,Js=new D,js=new D,io=new D,Qs=new D,Lc=new D,tr=new D;class J extends Te{constructor(t=new Ie,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Qs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(io.fromBufferAttribute(u,t),o?Qs.addScaledVector(io,h):Qs.addScaledVector(io.sub(e),h))}e.add(Qs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),ri.copy(t.ray).recast(t.near),!($s.containsPoint(ri.origin)===!1&&(ri.intersectSphere($s,Pc)===null||ri.origin.distanceToSquared(Pc)>(t.far-t.near)**2))&&(Cc.copy(r).invert(),ri.copy(t.ray).applyMatrix4(Cc),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,A=y;v<A;v+=3){const E=a.getX(v),R=a.getX(v+1),L=a.getX(v+2);s=er(this,f,t,n,l,h,u,E,R,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const w=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=er(this,o,t,n,l,h,u,w,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,A=y;v<A;v+=3){const E=v,R=v+1,L=v+2;s=er(this,f,t,n,l,h,u,E,R,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const w=m,y=m+1,v=m+2;s=er(this,o,t,n,l,h,u,w,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Yu(i,t,e,n,s,r,o,a){let c;if(t.side===ke?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ti,a),c===null)return null;tr.copy(a),tr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(tr);return l<e.near||l>e.far?null:{distance:l,point:tr.clone(),object:i}}function er(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ks),i.getVertexPosition(c,Js),i.getVertexPosition(l,js);const h=Yu(i,t,e,n,Ks,Js,js,Lc);if(h){const u=new D;_n.getBarycoord(Lc,Ks,Js,js,u),s&&(h.uv=_n.getInterpolatedAttribute(s,a,c,l,u,new vt)),r&&(h.uv1=_n.getInterpolatedAttribute(r,a,c,l,u,new vt)),o&&(h.normal=_n.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new D,materialIndex:0};_n.getNormal(Ks,Js,js,d.normal),h.face=d,h.barycoord=u}return h}class oe extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function g(_,m,f,w,y,v,A,E,R,L,b){const M=v/R,P=A/L,z=v/2,N=A/2,G=E/2,k=R+1,q=L+1;let $=0,W=0;const rt=new D;for(let lt=0;lt<q;lt++){const _t=lt*P-N;for(let Nt=0;Nt<k;Nt++){const Yt=Nt*M-z;rt[_]=Yt*w,rt[m]=_t*y,rt[f]=G,l.push(rt.x,rt.y,rt.z),rt[_]=0,rt[m]=0,rt[f]=E>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Nt/R),u.push(1-lt/L),$+=1}}for(let lt=0;lt<L;lt++)for(let _t=0;_t<R;_t++){const Nt=d+_t+k*lt,Yt=d+_t+k*(lt+1),qt=d+(_t+1)+k*(lt+1),te=d+(_t+1)+k*lt;c.push(Nt,Yt,te),c.push(Yt,qt,te),W+=6}a.addGroup(p,W,b),p+=W,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){const t={};for(let e=0;e<i.length;e++){const n=ns(i[e]);for(const s in n)t[s]=n[s]}return t}function Zu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const $u={clone:ns,merge:Ge};var Ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ku,this.fragmentShader=Ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Jl extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new D,Ic=new vt,Dc=new vt;class tn extends Jl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Ic,Dc),e.subVectors(Dc,Ic)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const zi=-90,Oi=1;class ju extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(zi,Oi,t,e);s.layers=this.layers,this.add(s);const r=new tn(zi,Oi,t,e);r.layers=this.layers,this.add(r);const o=new tn(zi,Oi,t,e);o.layers=this.layers,this.add(o);const a=new tn(zi,Oi,t,e);a.layers=this.layers,this.add(a);const c=new tn(zi,Oi,t,e);c.layers=this.layers,this.add(c);const l=new tn(zi,Oi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jl extends He{constructor(t=[],e=Qi,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qu extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oe(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Jn});r.uniforms.tEquirect.value=e;const o=new J(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=Sn),new ju(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class he extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const td={type:"move"};class so{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(td)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class La{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new La(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ql extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ed extends He{constructor(t=null,e=1,n=1,s,r,o,a,c,l=en,h=en,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uc extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bi=new _e,Nc=new _e,nr=[],Fc=new Si,nd=new _e,ps=new J,ms=new os;class la extends J{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),Fc.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Fc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),ms.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),Nc.multiplyMatrices(n,Bi),ps.matrixWorld=Nc,ps.raycast(t,nr);for(let o=0,a=nr.length;o<a;o++){const c=nr[o];c.instanceId=r,c.object=this,e.push(c)}nr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Uc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ed(new Float32Array(s*this.count),s,this.count,Ea,wn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ro=new D,id=new D,sd=new Jt;class li{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ro.subVectors(n,e).cross(id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ro),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||sd.getNormalMatrix(t),s=this.coplanarPoint(ro).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oi=new os,rd=new vt(.5,.5),ir=new D;class Ia{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],w=r[12],y=r[13],v=r[14],A=r[15];if(s[0].setComponents(l-o,p-h,f-g,A-w).normalize(),s[1].setComponents(l+o,p+h,f+g,A+w).normalize(),s[2].setComponents(l+a,p+u,f+_,A+y).normalize(),s[3].setComponents(l-a,p-u,f-_,A-y).normalize(),n)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(l-c,p-d,f-m,A-v).normalize();else if(s[4].setComponents(l-c,p-d,f-m,A-v).normalize(),e===bn)s[5].setComponents(l+c,p+d,f+m,A+v).normalize();else if(e===Mr)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){oi.center.set(0,0,0);const e=rd.distanceTo(t.center);return oi.radius=.7071067811865476+e,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ir.x=s.normal.x>0?t.max.x:t.min.x,ir.y=s.normal.y>0?t.max.y:t.min.y,ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class od extends wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const zc=new _e,ha=new Xl,sr=new os,rr=new D;class ad extends Te{constructor(t=new Ie,e=new od){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(s),sr.radius+=r,t.ray.intersectsSphere(sr)===!1)return;zc.copy(s).invert(),ha.copy(t.ray).applyMatrix4(zc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,_=p;g<_;g++){const m=l.getX(g);rr.fromBufferAttribute(u,m),Oc(rr,m,c,s,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,_=p;g<_;g++)rr.fromBufferAttribute(u,g),Oc(rr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Oc(i,t,e,n,s,r,o){const a=ha.distanceSqToPoint(i);if(a<e){const c=new D;ha.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ua extends He{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class th extends He{constructor(t,e,n=xi,s,r,o,a=en,c=en,l,h=Rs,u=1){if(h!==Rs&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class eh extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Tr extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new D,h=new vt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Se extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;w(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(p,2));function w(){const v=new D,A=new D;let E=0;const R=(e-t)/n;for(let L=0;L<=r;L++){const b=[],M=L/r,P=M*(e-t)+t;for(let z=0;z<=s;z++){const N=z/s,G=N*c+a,k=Math.sin(G),q=Math.cos(G);A.x=P*k,A.y=-M*n+m,A.z=P*q,u.push(A.x,A.y,A.z),v.set(k,R,q).normalize(),d.push(v.x,v.y,v.z),p.push(N,1-M),b.push(g++)}_.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){const M=_[b][L],P=_[b+1][L],z=_[b+1][L+1],N=_[b][L+1];(t>0||b!==0)&&(h.push(M,P,N),E+=3),(e>0||b!==r-1)&&(h.push(P,z,N),E+=3)}l.addGroup(f,E,0),f+=E}function y(v){const A=g,E=new vt,R=new D;let L=0;const b=v===!0?t:e,M=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;const P=g;for(let z=0;z<=s;z++){const G=z/s*c+a,k=Math.cos(G),q=Math.sin(G);R.x=b*q,R.y=m*M,R.z=b*k,u.push(R.x,R.y,R.z),d.push(0,M,0),E.x=k*.5+.5,E.y=q*.5*M+.5,p.push(E.x,E.y),g++}for(let z=0;z<s;z++){const N=A+z,G=P+z;v===!0?h.push(G,G+1,N):h.push(G+1,G,N),L+=3}l.addGroup(f,L,v===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Da extends Se{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Da(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ua extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const y=new D,v=new D,A=new D;for(let E=0;E<e.length;E+=3)p(e[E+0],y),p(e[E+1],v),p(e[E+2],A),c(y,v,A,w)}function c(w,y,v,A){const E=A+1,R=[];for(let L=0;L<=E;L++){R[L]=[];const b=w.clone().lerp(v,L/E),M=y.clone().lerp(v,L/E),P=E-L;for(let z=0;z<=P;z++)z===0&&L===E?R[L][z]=b:R[L][z]=b.clone().lerp(M,z/P)}for(let L=0;L<E;L++)for(let b=0;b<2*(E-L)-1;b++){const M=Math.floor(b/2);b%2===0?(d(R[L][M+1]),d(R[L+1][M]),d(R[L][M])):(d(R[L][M+1]),d(R[L+1][M+1]),d(R[L+1][M]))}}function l(w){const y=new D;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(w),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const w=new D;for(let y=0;y<r.length;y+=3){w.x=r[y+0],w.y=r[y+1],w.z=r[y+2];const v=m(w)/2/Math.PI+.5,A=f(w)/Math.PI+.5;o.push(v,1-A)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){const y=o[w+0],v=o[w+2],A=o[w+4],E=Math.max(y,v,A),R=Math.min(y,v,A);E>.9&&R<.1&&(y<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),A<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function p(w,y){const v=w*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const w=new D,y=new D,v=new D,A=new D,E=new vt,R=new vt,L=new vt;for(let b=0,M=0;b<r.length;b+=9,M+=6){w.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),A.copy(w).add(y).add(v).divideScalar(3);const P=m(A);_(E,M+0,w,P),_(R,M+2,y,P),_(L,M+4,v,P)}}function _(w,y,v,A){A<0&&w.x===1&&(o[y]=w.x-1),v.x===0&&v.z===0&&(o[y]=A/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function f(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ua(t.vertices,t.indices,t.radius,t.details)}}class Cn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new vt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],o=[],a=new D,c=new _e;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ee(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ee(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Na extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new vt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class cd extends Na{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Fa(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const or=new D,oo=new Fa,ao=new Fa,co=new Fa;class nh extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(or.subVectors(s[0],s[1]).add(s[0]),l=or);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(or.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=or),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),oo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),ao.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),co.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(oo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ao.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),co.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(oo.calc(c),ao.calc(c),co.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ld(i,t){const e=1-i;return e*e*t}function hd(i,t){return 2*(1-i)*i*t}function ud(i,t){return i*i*t}function Ss(i,t,e,n){return ld(i,t)+hd(i,e)+ud(i,n)}function dd(i,t){const e=1-i;return e*e*e*t}function fd(i,t){const e=1-i;return 3*e*e*i*t}function pd(i,t){return 3*(1-i)*i*i*t}function md(i,t){return i*i*i*t}function ws(i,t,e,n,s){return dd(i,t)+fd(i,e)+pd(i,n)+md(i,s)}class ih extends Cn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ws(t,s.x,r.x,o.x,a.x),ws(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gd extends Cn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ws(t,s.x,r.x,o.x,a.x),ws(t,s.y,r.y,o.y,a.y),ws(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sh extends Cn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _d extends Cn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rh extends Cn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ss(t,s.x,r.x,o.x),Ss(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oh extends Cn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ss(t,s.x,r.x,o.x),Ss(t,s.y,r.y,o.y),Ss(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ah extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Bc(a,c.x,l.x,h.x,u.x),Bc(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new vt().fromArray(s))}return this}}var Sr=Object.freeze({__proto__:null,ArcCurve:cd,CatmullRomCurve3:nh,CubicBezierCurve:ih,CubicBezierCurve3:gd,EllipseCurve:Na,LineCurve:sh,LineCurve3:_d,QuadraticBezierCurve:rh,QuadraticBezierCurve3:oh,SplineCurve:ah});class xd extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Sr[s.type]().fromJSON(s))}return this}}class kc extends xd{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new sh(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new rh(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new ih(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ah(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Na(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ch extends kc{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new kc().fromJSON(s))}return this}}function vd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=lh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=bd(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const p=i[d],g=i[d+1];p<a&&(a=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ls(r,o,e,a,c,l,0),o}function lh(i,t,e,n,s){let r;if(s===Nd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Hc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Hc(o/n|0,i[o],i[o+1],r);return r&&is(r,r.next)&&(Ds(r),r=r.next),r}function yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(is(e,e.next)||be(e.prev,e,e.next)===0)){if(Ds(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ls(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Cd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?yd(i,n,s,r):Md(i)){t.push(c.i,i.i,l.i),Ds(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Sd(yi(i),t),Ls(i,t,e,n,s,r,2)):o===2&&wd(i,t,e,n,s,r):Ls(yi(i),t,e,n,s,r,1);break}}}function Md(i){const t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&vs(s,a,r,c,o,l,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(be(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,c,l),g=Math.min(h,u,d),_=Math.max(a,c,l),m=Math.max(h,u,d),f=da(p,g,t,e,n),w=da(_,m,t,e,n);let y=i.prevZ,v=i.nextZ;for(;y&&y.z>=f&&v&&v.z<=w;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&vs(a,h,c,u,l,d,y.x,y.y)&&be(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&vs(a,h,c,u,l,d,v.x,v.y)&&be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&vs(a,h,c,u,l,d,y.x,y.y)&&be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=w;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&vs(a,h,c,u,l,d,v.x,v.y)&&be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Sd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!is(n,s)&&uh(n,e,e.next,s)&&Is(n,s)&&Is(s,n)&&(t.push(n.i,e.i,s.i),Ds(e),Ds(e.next),e=i=s),e=e.next}while(e!==i);return yi(e)}function wd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Id(o,a)){let c=dh(o,a);o=yi(o,o.next),c=yi(c,c.next),Ls(o,t,e,n,s,r,0),Ls(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function bd(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=lh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Ld(l))}s.sort(Ed);for(let r=0;r<s.length;r++)e=Td(s[r],e);return e}function Ed(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Td(i,t){const e=Ad(i,t);if(!e)return t;const n=dh(e,i);return yi(n,n.next),yi(e,e.next)}function Ad(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(is(i,e))return e;do{if(is(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&hh(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Is(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Rd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Rd(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function Cd(i,t,e,n){let s=i;do s.z===0&&(s.z=da(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pd(s)}function Pd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function da(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ld(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function vs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&hh(i,t,e,n,s,r,o,a)}function Id(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Dd(i,t)&&(Is(i,t)&&Is(t,i)&&Ud(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||is(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function is(i,t){return i.x===t.x&&i.y===t.y}function uh(i,t,e,n){const s=cr(be(i,t,e)),r=cr(be(i,t,n)),o=cr(be(e,n,i)),a=cr(be(e,n,t));return!!(s!==r&&o!==a||s===0&&ar(i,e,t)||r===0&&ar(i,n,t)||o===0&&ar(e,i,n)||a===0&&ar(e,t,n))}function ar(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function cr(i){return i>0?1:i<0?-1:0}function Dd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Is(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function Ud(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function dh(i,t){const e=fa(i.i,i.x,i.y),n=fa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hc(i,t,e,n){const s=fa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fa(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Fd{static triangulate(t,e,n=2){return vd(t,e,n)}}class Xi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Xi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Vc(t),Gc(n,t);let o=t.length;e.forEach(Vc);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Gc(n,e[c]);const a=Fd.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Vc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class za extends Ie{constructor(t=new ch([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:zd;let y,v=!1,A,E,R,L;f&&(y=f.getSpacedPoints(h),v=!0,d=!1,A=f.computeFrenetFrames(h,!1),E=new D,R=new D,L=new D),d||(m=0,p=0,g=0,_=0);const b=a.extractPoints(l);let M=b.shape;const P=b.holes;if(!Xi.isClockWise(M)){M=M.reverse();for(let nt=0,et=P.length;nt<et;nt++){const j=P[nt];Xi.isClockWise(j)&&(P[nt]=j.reverse())}}function N(nt){const j=10000000000000001e-36;let Q=nt[0];for(let pt=1;pt<=nt.length;pt++){const ot=pt%nt.length,xt=nt[ot],Vt=xt.x-Q.x,Bt=xt.y-Q.y,S=Vt*Vt+Bt*Bt,x=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(Q.x),Math.abs(Q.y)),U=j*x*x;if(S<=U){nt.splice(ot,1),pt--;continue}Q=xt}}N(M),P.forEach(N);const G=P.length,k=M;for(let nt=0;nt<G;nt++){const et=P[nt];M=M.concat(et)}function q(nt,et,j){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(et,j)}const $=M.length;function W(nt,et,j){let Q,pt,ot;const xt=nt.x-et.x,Vt=nt.y-et.y,Bt=j.x-nt.x,S=j.y-nt.y,x=xt*xt+Vt*Vt,U=xt*S-Vt*Bt;if(Math.abs(U)>Number.EPSILON){const H=Math.sqrt(x),K=Math.sqrt(Bt*Bt+S*S),X=et.x-Vt/H,gt=et.y+xt/H,ct=j.x-S/K,It=j.y+Bt/K,Dt=((ct-X)*S-(It-gt)*Bt)/(xt*S-Vt*Bt);Q=X+xt*Dt-nt.x,pt=gt+Vt*Dt-nt.y;const ht=Q*Q+pt*pt;if(ht<=2)return new vt(Q,pt);ot=Math.sqrt(ht/2)}else{let H=!1;xt>Number.EPSILON?Bt>Number.EPSILON&&(H=!0):xt<-Number.EPSILON?Bt<-Number.EPSILON&&(H=!0):Math.sign(Vt)===Math.sign(S)&&(H=!0),H?(Q=-Vt,pt=xt,ot=Math.sqrt(x)):(Q=xt,pt=Vt,ot=Math.sqrt(x/2))}return new vt(Q/ot,pt/ot)}const rt=[];for(let nt=0,et=k.length,j=et-1,Q=nt+1;nt<et;nt++,j++,Q++)j===et&&(j=0),Q===et&&(Q=0),rt[nt]=W(k[nt],k[j],k[Q]);const lt=[];let _t,Nt=rt.concat();for(let nt=0,et=G;nt<et;nt++){const j=P[nt];_t=[];for(let Q=0,pt=j.length,ot=pt-1,xt=Q+1;Q<pt;Q++,ot++,xt++)ot===pt&&(ot=0),xt===pt&&(xt=0),_t[Q]=W(j[Q],j[ot],j[xt]);lt.push(_t),Nt=Nt.concat(_t)}let Yt;if(m===0)Yt=Xi.triangulateShape(k,P);else{const nt=[],et=[];for(let j=0;j<m;j++){const Q=j/m,pt=p*Math.cos(Q*Math.PI/2),ot=g*Math.sin(Q*Math.PI/2)+_;for(let xt=0,Vt=k.length;xt<Vt;xt++){const Bt=q(k[xt],rt[xt],ot);Lt(Bt.x,Bt.y,-pt),Q===0&&nt.push(Bt)}for(let xt=0,Vt=G;xt<Vt;xt++){const Bt=P[xt];_t=lt[xt];const S=[];for(let x=0,U=Bt.length;x<U;x++){const H=q(Bt[x],_t[x],ot);Lt(H.x,H.y,-pt),Q===0&&S.push(H)}Q===0&&et.push(S)}}Yt=Xi.triangulateShape(nt,et)}const qt=Yt.length,te=g+_;for(let nt=0;nt<$;nt++){const et=d?q(M[nt],Nt[nt],te):M[nt];v?(R.copy(A.normals[0]).multiplyScalar(et.x),E.copy(A.binormals[0]).multiplyScalar(et.y),L.copy(y[0]).add(R).add(E),Lt(L.x,L.y,L.z)):Lt(et.x,et.y,0)}for(let nt=1;nt<=h;nt++)for(let et=0;et<$;et++){const j=d?q(M[et],Nt[et],te):M[et];v?(R.copy(A.normals[nt]).multiplyScalar(j.x),E.copy(A.binormals[nt]).multiplyScalar(j.y),L.copy(y[nt]).add(R).add(E),Lt(L.x,L.y,L.z)):Lt(j.x,j.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){const et=nt/m,j=p*Math.cos(et*Math.PI/2),Q=g*Math.sin(et*Math.PI/2)+_;for(let pt=0,ot=k.length;pt<ot;pt++){const xt=q(k[pt],rt[pt],Q);Lt(xt.x,xt.y,u+j)}for(let pt=0,ot=P.length;pt<ot;pt++){const xt=P[pt];_t=lt[pt];for(let Vt=0,Bt=xt.length;Vt<Bt;Vt++){const S=q(xt[Vt],_t[Vt],Q);v?Lt(S.x,S.y+y[h-1].y,y[h-1].x+j):Lt(S.x,S.y,u+j)}}}tt(),st();function tt(){const nt=s.length/3;if(d){let et=0,j=$*et;for(let Q=0;Q<qt;Q++){const pt=Yt[Q];Tt(pt[2]+j,pt[1]+j,pt[0]+j)}et=h+m*2,j=$*et;for(let Q=0;Q<qt;Q++){const pt=Yt[Q];Tt(pt[0]+j,pt[1]+j,pt[2]+j)}}else{for(let et=0;et<qt;et++){const j=Yt[et];Tt(j[2],j[1],j[0])}for(let et=0;et<qt;et++){const j=Yt[et];Tt(j[0]+$*h,j[1]+$*h,j[2]+$*h)}}n.addGroup(nt,s.length/3-nt,0)}function st(){const nt=s.length/3;let et=0;At(k,et),et+=k.length;for(let j=0,Q=P.length;j<Q;j++){const pt=P[j];At(pt,et),et+=pt.length}n.addGroup(nt,s.length/3-nt,1)}function At(nt,et){let j=nt.length;for(;--j>=0;){const Q=j;let pt=j-1;pt<0&&(pt=nt.length-1);for(let ot=0,xt=h+m*2;ot<xt;ot++){const Vt=$*ot,Bt=$*(ot+1),S=et+Q+Vt,x=et+pt+Vt,U=et+pt+Bt,H=et+Q+Bt;jt(S,x,U,H)}}}function Lt(nt,et,j){c.push(nt),c.push(et),c.push(j)}function Tt(nt,et,j){ae(nt),ae(et),ae(j);const Q=s.length/3,pt=w.generateTopUV(n,s,Q-3,Q-2,Q-1);I(pt[0]),I(pt[1]),I(pt[2])}function jt(nt,et,j,Q){ae(nt),ae(et),ae(Q),ae(et),ae(j),ae(Q);const pt=s.length/3,ot=w.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);I(ot[0]),I(ot[1]),I(ot[3]),I(ot[1]),I(ot[2]),I(ot[3])}function ae(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function I(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Od(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sr[s.type]().fromJSON(s)),new za(n,t.options)}}const zd={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(a,c),new vt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new vt(o,1-c),new vt(l,1-u),new vt(d,1-g),new vt(_,1-f)]:[new vt(a,1-c),new vt(h,1-u),new vt(p,1-g),new vt(m,1-f)]}};function Od(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ce extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const w=f*d-o;for(let y=0;y<l;y++){const v=y*u-r;g.push(v,-w,0),_.push(0,0,1),m.push(y/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){const y=w+l*f,v=w+l*(f+1),A=w+1+l*(f+1),E=w+1+l*f;p.push(y,v,E),p.push(v,A,E)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ar extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,d=new D,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const w=[],y=f/n;let v=0;f===0&&o===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const E=A/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+v,1-y),w.push(l++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<e;w++){const y=h[f][w+1],v=h[f][w],A=h[f+1][w],E=h[f+1][w+1];(f!==0||o>0)&&p.push(y,v,E),(f!==n-1||c<Math.PI)&&p.push(v,A,E)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Oa extends Ua{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oa(t.radius,t.detail)}}class un extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new D,u=new D,d=new D;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,w=(s+1)*p+g;o.push(_,m,w),o.push(m,f,w)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ba extends Ie{constructor(t=new oh(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new vt;let h=new D;const u=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(p,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),w(),f()}function m(y){h=t.getPointAt(y/e,h);const v=o.normals[y],A=o.binormals[y];for(let E=0;E<=s;E++){const R=E/s*Math.PI*2,L=Math.sin(R),b=-Math.cos(R);c.x=b*v.x+L*A.x,c.y=b*v.y+L*A.y,c.z=b*v.z+L*A.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){const A=(s+1)*(y-1)+(v-1),E=(s+1)*y+(v-1),R=(s+1)*y+v,L=(s+1)*(y-1)+v;g.push(A,E,L),g.push(E,R,L)}}function w(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)l.x=y/e,l.y=v/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ba(new Sr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Wt extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ms extends Wt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Bd extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kd extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hd extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ka extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vd extends ka{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const lo=new _e,Wc=new D,Xc=new D;class fh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wc),Xc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xc),e.updateMatrixWorld(),lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const qc=new _e,gs=new D,ho=new D;class Gd extends fh{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(gs),ho.copy(n.position),ho.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ho),n.updateMatrixWorld(),s.makeTranslation(-gs.x,-gs.y,-gs.z),qc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc,n.coordinateSystem,n.reversedDepth)}}class Zn extends ka{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ph extends Jl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Wd extends fh{constructor(){super(new ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yc extends ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Wd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Xd extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Zc(i,t,e,n){const s=qd(n);switch(e){case Bl:return i*t;case Ea:return i*t/s.components*s.byteLength;case Ta:return i*t/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case Aa:return i*t*2/s.components*s.byteLength;case kl:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case Ra:return i*t*4/s.components*s.byteLength;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:case zo:return Math.max(i,16)*Math.max(t,8)/4;case Uo:case Fo:return Math.max(i,8)*Math.max(t,8)/2;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ta:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ea:case na:case ia:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sa:case ra:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oa:case aa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qd(i){switch(i){case An:case Nl:return{byteLength:1,components:1};case Ts:case Fl:case Ns:return{byteLength:2,components:1};case wa:case ba:return{byteLength:2,components:4};case xi:case Sa:case wn:return{byteLength:4,components:1};case zl:case Ol:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ma}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ma);function mh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yd(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$d=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cf=`#ifdef USE_IRIDESCENCE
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
#endif`,lf=`#ifdef USE_BUMPMAP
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,vf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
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
#endif`,Mf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ff=`#ifdef USE_GRADIENTMAP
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
}`,zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kf=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,Hf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qf=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,Zf=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$f=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$p=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`#include <common>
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
}`,em=`#if DEPTH_PACKING == 3200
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
}`,nm=`#define DISTANCE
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
}`,im=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`uniform float scale;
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
}`,am=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,lm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,fm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gm=`#define PHONG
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
}`,_m=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,vm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,Mm=`#define TOON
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
}`,ym=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,wm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Zd,alphahash_pars_fragment:$d,alphamap_fragment:Kd,alphamap_pars_fragment:Jd,alphatest_fragment:jd,alphatest_pars_fragment:Qd,aomap_fragment:tf,aomap_pars_fragment:ef,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:of,bsdfs:af,iridescence_fragment:cf,bumpmap_pars_fragment:lf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:df,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:_f,common:xf,cube_uv_reflection_fragment:vf,defaultnormal_vertex:Mf,displacementmap_pars_vertex:yf,displacementmap_vertex:Sf,emissivemap_fragment:wf,emissivemap_pars_fragment:bf,colorspace_fragment:Ef,colorspace_pars_fragment:Tf,envmap_fragment:Af,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Cf,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Hf,envmap_vertex:Lf,fog_vertex:If,fog_pars_vertex:Df,fog_fragment:Uf,fog_pars_fragment:Nf,gradientmap_pars_fragment:Ff,lightmap_pars_fragment:zf,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Bf,lights_pars_begin:kf,lights_toon_fragment:Vf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Wf,lights_phong_pars_fragment:Xf,lights_physical_fragment:qf,lights_physical_pars_fragment:Yf,lights_fragment_begin:Zf,lights_fragment_maps:$f,lights_fragment_end:Kf,logdepthbuf_fragment:Jf,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:Qf,logdepthbuf_vertex:tp,map_fragment:ep,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:op,morphinstance_vertex:ap,morphcolor_vertex:cp,morphnormal_vertex:lp,morphtarget_pars_vertex:hp,morphtarget_vertex:up,normal_fragment_begin:dp,normal_fragment_maps:fp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:vp,clearcoat_pars_fragment:Mp,iridescence_pars_fragment:yp,opaque_fragment:Sp,packing:wp,premultiplied_alpha_fragment:bp,project_vertex:Ep,dithering_fragment:Tp,dithering_pars_fragment:Ap,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Lp,shadowmap_vertex:Ip,shadowmask_pars_fragment:Dp,skinbase_vertex:Up,skinning_pars_vertex:Np,skinning_vertex:Fp,skinnormal_vertex:zp,specularmap_fragment:Op,specularmap_pars_fragment:Bp,tonemapping_fragment:kp,tonemapping_pars_fragment:Hp,transmission_fragment:Vp,transmission_pars_fragment:Gp,uv_pars_fragment:Wp,uv_pars_vertex:Xp,uv_vertex:qp,worldpos_vertex:Yp,background_vert:Zp,background_frag:$p,backgroundCube_vert:Kp,backgroundCube_frag:Jp,cube_vert:jp,cube_frag:Qp,depth_vert:tm,depth_frag:em,distanceRGBA_vert:nm,distanceRGBA_frag:im,equirect_vert:sm,equirect_frag:rm,linedashed_vert:om,linedashed_frag:am,meshbasic_vert:cm,meshbasic_frag:lm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:dm,meshmatcap_frag:fm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:_m,meshphysical_vert:xm,meshphysical_frag:vm,meshtoon_vert:Mm,meshtoon_frag:ym,points_vert:Sm,points_frag:wm,shadow_vert:bm,shadow_frag:Em,sprite_vert:Tm,sprite_frag:Am},yt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},yn={basic:{uniforms:Ge([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ge([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ge([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ge([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ge([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ge([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ge([yt.points,yt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ge([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ge([yt.common,yt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ge([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ge([yt.sprite,yt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ge([yt.common,yt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ge([yt.lights,yt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};yn.physical={uniforms:Ge([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const lr={r:0,b:0,g:0},ai=new Ze,Rm=new _e;function Cm(i,t,e,n,s,r,o){const a=new Xt(0);let c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1;const A=g(y);A===null?f(a,c):A&&A.isColor&&(f(A,1),v=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===Er)?(h===void 0&&(h=new J(new oe(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:ns(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ai.copy(v.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(ai)),h.material.toneMapped=re.getTransfer(A.colorSpace)!==fe,(u!==A||d!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new J(new Ce(2,2),new Rn({name:"BackgroundMaterial",uniforms:ns(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=re.getTransfer(A.colorSpace)!==fe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,v){y.getRGB(lr,Kl(i)),n.buffers.color.setClear(lr.r,lr.g,lr.b,v,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:_,addToRenderList:m,dispose:w}}function Pm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(M,P,z,N,G){let k=!1;const q=u(N,z,P);r!==q&&(r=q,l(r.object)),k=p(M,N,z,G),k&&g(M,N,z,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(M,P,z,N),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,z){const N=z.wireframe===!0;let G=n[M.id];G===void 0&&(G={},n[M.id]=G);let k=G[P.id];k===void 0&&(k={},G[P.id]=k);let q=k[N];return q===void 0&&(q=d(c()),k[N]=q),q}function d(M){const P=[],z=[],N=[];for(let G=0;G<e;G++)P[G]=0,z[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:N,object:M,attributes:{},index:null}}function p(M,P,z,N){const G=r.attributes,k=P.attributes;let q=0;const $=z.getAttributes();for(const W in $)if($[W].location>=0){const lt=G[W];let _t=k[W];if(_t===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),lt===void 0||lt.attribute!==_t||_t&&lt.data!==_t.data)return!0;q++}return r.attributesNum!==q||r.index!==N}function g(M,P,z,N){const G={},k=P.attributes;let q=0;const $=z.getAttributes();for(const W in $)if($[W].location>=0){let lt=k[W];lt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor));const _t={};_t.attribute=lt,lt&&lt.data&&(_t.data=lt.data),G[W]=_t,q++}r.attributes=G,r.attributesNum=q,r.index=N}function _(){const M=r.newAttributes;for(let P=0,z=M.length;P<z;P++)M[P]=0}function m(M){f(M,0)}function f(M,P){const z=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;z[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),G[M]!==P&&(i.vertexAttribDivisor(M,P),G[M]=P)}function w(){const M=r.newAttributes,P=r.enabledAttributes;for(let z=0,N=P.length;z<N;z++)P[z]!==M[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function y(M,P,z,N,G,k,q){q===!0?i.vertexAttribIPointer(M,P,z,G,k):i.vertexAttribPointer(M,P,z,N,G,k)}function v(M,P,z,N){_();const G=N.attributes,k=z.getAttributes(),q=P.defaultAttributeValues;for(const $ in k){const W=k[$];if(W.location>=0){let rt=G[$];if(rt===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){const lt=rt.normalized,_t=rt.itemSize,Nt=t.get(rt);if(Nt===void 0)continue;const Yt=Nt.buffer,qt=Nt.type,te=Nt.bytesPerElement,tt=qt===i.INT||qt===i.UNSIGNED_INT||rt.gpuType===Sa;if(rt.isInterleavedBufferAttribute){const st=rt.data,At=st.stride,Lt=rt.offset;if(st.isInstancedInterleavedBuffer){for(let Tt=0;Tt<W.locationSize;Tt++)f(W.location+Tt,st.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Tt=0;Tt<W.locationSize;Tt++)m(W.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Tt=0;Tt<W.locationSize;Tt++)y(W.location+Tt,_t/W.locationSize,qt,lt,At*te,(Lt+_t/W.locationSize*Tt)*te,tt)}else{if(rt.isInstancedBufferAttribute){for(let st=0;st<W.locationSize;st++)f(W.location+st,rt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let st=0;st<W.locationSize;st++)m(W.location+st);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let st=0;st<W.locationSize;st++)y(W.location+st,_t/W.locationSize,qt,lt,_t*te,_t/W.locationSize*st*te,tt)}}else if(q!==void 0){const lt=q[$];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(W.location,lt);break;case 3:i.vertexAttrib3fv(W.location,lt);break;case 4:i.vertexAttrib4fv(W.location,lt);break;default:i.vertexAttrib1fv(W.location,lt)}}}}w()}function A(){L();for(const M in n){const P=n[M];for(const z in P){const N=P[z];for(const G in N)h(N[G].object),delete N[G];delete P[z]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const z in P){const N=P[z];for(const G in N)h(N[G].object),delete N[G];delete P[z]}delete n[M.id]}function R(M){for(const P in n){const z=n[P];if(z[M.id]===void 0)continue;const N=z[M.id];for(const G in N)h(N[G].object),delete N[G];delete z[M.id]}}function L(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Lm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Im(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==xn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const L=R===Ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==An&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==wn&&!L)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:E}}function Dm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new li,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const w=r?0:n,y=w*4;let v=f.clippingState||null;c.value=v,v=h(g,d,y,p);for(let A=0;A!==y;++A)v[A]=e[A];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,v=p;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Um(i){let t=new WeakMap;function e(o,a){return a===Lo?o.mapping=Qi:a===Io&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Lo||a===Io)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Qu(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const qi=4,$c=[.125,.215,.35,.446,.526,.582],di=20,uo=new ph,Kc=new Xt;let fo=null,po=0,mo=0,go=!1;const hi=(1+Math.sqrt(5))/2,ki=1/hi,Jc=[new D(-hi,ki,0),new D(hi,ki,0),new D(-ki,0,hi),new D(ki,0,hi),new D(0,hi,-ki),new D(0,hi,ki),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Nm=new D;class pa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Nm}=r;fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fo,po,mo),this._renderer.xr.enabled=go,t.scissorTest=!1,hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Ns,format:xn,colorSpace:es,depthBuffer:!1},s=jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fm(r)),this._blurMaterial=zm(r,t,e)}return s}_compileMaterial(t){const e=new J(this._lodPlanes[0],t);this._renderer.compile(e,uo)}_sceneToCubeUV(t,e,n,s,r){const c=new tn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Kc),u.toneMapping=jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Mi({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),m=new J(new oe,_);let f=!1;const w=t.background;w?w.isColor&&(_.color.copy(w),t.background=null,f=!0):(_.color.copy(Kc),f=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const A=this._cubeSize;hr(s,v*A,y>2?A:0,A,A),u.setRenderTarget(s),f&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new J(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;hr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,uo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jc[(s-r-1)%Jc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new J(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*di-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):di;m>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);const f=[];let w=0;for(let R=0;R<di;++R){const L=R/_,b=Math.exp(-L*L/2);f.push(b),R===0?w+=b:R<m&&(w+=2*b)}for(let R=0;R<f.length;R++)f[R]=f[R]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const v=this._sizeLods[s],A=3*v*(s>y-qi?s-y+qi:0),E=4*(this._cubeSize-v);hr(e,A,E,3*v,2*v),c.setRenderTarget(e),c.render(u,uo)}}function Fm(i){const t=[],e=[],n=[];let s=i;const r=i-qi+1+$c.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-qi?c=$c[o-i+qi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,w=new Float32Array(_*g*p),y=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let E=0;E<p;E++){const R=E%3*2/3-1,L=E>2?0:-1,b=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];w.set(b,_*g*E),y.set(d,m*g*E);const M=[E,E,E,E,E,E];v.set(M,f*g*E)}const A=new Ie;A.setAttribute("position",new we(w,_)),A.setAttribute("uv",new we(y,m)),A.setAttribute("faceIndex",new we(v,f)),t.push(A),s>qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jc(i,t,e){const n=new vi(i,t,e);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zm(i,t,e){const n=new Float32Array(di),s=new D(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Qc(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function tl(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Ha(){return`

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
	`}function Om(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Lo||c===Io,h=c===Qi||c===ts;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new pa(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new pa(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Bm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER)}function l(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const w=p.array;_=p.version;for(let y=0,v=w.length;y<v;y+=3){const A=w[y+0],E=w[y+1],R=w[y+2];d.push(A,E,E,R,R,A)}}else if(g!==void 0){const w=g.array;_=g.version;for(let y=0,v=w.length/3-1;y<v;y+=3){const A=y+0,E=y+1,R=y+2;d.push(A,E,E,R,R,A)}}else return;const m=new(Gl(d)?$l:Zl)(d,1);m.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Hm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*_[w];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,t,e){const n=new WeakMap,s=new pe;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let A=a.attributes.position.count*v,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const R=new Float32Array(A*E*4*u),L=new Wl(R,A,E,u);L.type=wn,L.needsUpdate=!0;const b=v*4;for(let P=0;P<u;P++){const z=f[P],N=w[P],G=y[P],k=A*E*4*P;for(let q=0;q<z.count;q++){const $=q*b;g===!0&&(s.fromBufferAttribute(z,q),R[k+$+0]=s.x,R[k+$+1]=s.y,R[k+$+2]=s.z,R[k+$+3]=0),_===!0&&(s.fromBufferAttribute(N,q),R[k+$+4]=s.x,R[k+$+5]=s.y,R[k+$+6]=s.z,R[k+$+7]=0),m===!0&&(s.fromBufferAttribute(G,q),R[k+$+8]=s.x,R[k+$+9]=s.y,R[k+$+10]=s.z,R[k+$+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new vt(A,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const gh=new He,el=new th(1,1),_h=new Wl,xh=new Fu,vh=new jl,nl=[],il=[],sl=new Float32Array(16),rl=new Float32Array(9),ol=new Float32Array(4);function as(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=nl[s];if(r===void 0&&(r=new Float32Array(s),nl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rr(i,t){let e=il[t];e===void 0&&(e=new Int32Array(t),il[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function $m(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;ol.set(n),i.uniformMatrix2fv(this.addr,!1,ol),Ue(e,n)}}function Km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;rl.set(n),i.uniformMatrix3fv(this.addr,!1,rl),Ue(e,n)}}function Jm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;sl.set(n),i.uniformMatrix4fv(this.addr,!1,sl),Ue(e,n)}}function jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function t0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function e0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function n0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function s0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function r0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function o0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(el.compareFunction=Vl,r=el):r=gh,e.setTexture2D(t||r,s)}function a0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xh,s)}function c0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||vh,s)}function l0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_h,s)}function h0(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Zm;case 35674:return $m;case 35675:return Km;case 35676:return Jm;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return t0;case 35669:case 35673:return e0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return l0}}function u0(i,t){i.uniform1fv(this.addr,t)}function d0(i,t){const e=as(t,this.size,2);i.uniform2fv(this.addr,e)}function f0(i,t){const e=as(t,this.size,3);i.uniform3fv(this.addr,e)}function p0(i,t){const e=as(t,this.size,4);i.uniform4fv(this.addr,e)}function m0(i,t){const e=as(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g0(i,t){const e=as(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _0(i,t){const e=as(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function x0(i,t){i.uniform1iv(this.addr,t)}function v0(i,t){i.uniform2iv(this.addr,t)}function M0(i,t){i.uniform3iv(this.addr,t)}function y0(i,t){i.uniform4iv(this.addr,t)}function S0(i,t){i.uniform1uiv(this.addr,t)}function w0(i,t){i.uniform2uiv(this.addr,t)}function b0(i,t){i.uniform3uiv(this.addr,t)}function E0(i,t){i.uniform4uiv(this.addr,t)}function T0(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gh,r[o])}function A0(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xh,r[o])}function R0(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vh,r[o])}function C0(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_h,r[o])}function P0(i){switch(i){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return _0;case 5124:case 35670:return x0;case 35667:case 35671:return v0;case 35668:case 35672:return M0;case 35669:case 35673:return y0;case 5125:return S0;case 36294:return w0;case 36295:return b0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return C0}}class L0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h0(e.type)}}class I0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P0(e.type)}}class D0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const _o=/(\w+)(\])?(\[|\.)?/g;function al(i,t){i.seq.push(t),i.map[t.id]=t}function U0(i,t,e){const n=i.name,s=n.length;for(_o.lastIndex=0;;){const r=_o.exec(n),o=_o.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){al(e,l===void 0?new L0(a,i,t):new I0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new D0(a),al(e,u)),e=u}}}class gr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);U0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function cl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const N0=37297;let F0=0;function z0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ll=new Jt;function O0(i){re._getMatrix(ll,re.workingColorSpace,i);const t=`mat3( ${ll.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case vr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+z0(i.getShaderSource(t),a)}else return r}function B0(i,t){const e=O0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function k0(i,t){let e;switch(t){case uu:e="Linear";break;case du:e="Reinhard";break;case fu:e="Cineon";break;case Dl:e="ACESFilmic";break;case mu:e="AgX";break;case gu:e="Neutral";break;case pu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ur=new D;function H0(){re.getLuminanceCoefficients(ur);const i=ur.x.toFixed(4),t=ur.y.toFixed(4),e=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function G0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ys(i){return i!==""}function ul(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const X0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ma(i){return i.replace(X0,Y0)}const q0=new Map;function Y0(i,t){let e=Qt[t];if(e===void 0){const n=q0.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ma(e)}const Z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fl(i){return i.replace(Z0,$0)}function $0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ll?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Il?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function J0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ts&&(t="ENVMAP_MODE_REFRACTION"),t}function Q0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ya:t="ENVMAP_BLENDING_MULTIPLY";break;case lu:t="ENVMAP_BLENDING_MIX";break;case hu:t="ENVMAP_BLENDING_ADD";break}return t}function tg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function eg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=K0(e),l=J0(e),h=j0(e),u=Q0(e),d=tg(e),p=V0(e),g=G0(r),_=s.createProgram();let m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),f.length>0&&(f+=`
`)):(m=[pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),f=[pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==jn?k0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,B0("linearToOutputTexel",e.outputColorSpace),H0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),o=ma(o),o=ul(o,e),o=dl(o,e),a=ma(a),a=ul(a,e),a=dl(a,e),o=fl(o),a=fl(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=w+m+o,v=w+f+a,A=cl(s,s.VERTEX_SHADER,y),E=cl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(A)||"",G=s.getShaderInfoLog(E)||"",k=z.trim(),q=N.trim(),$=G.trim();let W=!0,rt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{const lt=hl(s,A,"vertex"),_t=hl(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+lt+`
`+_t)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(q===""||$==="")&&(rt=!1);rt&&(P.diagnostics={runnable:W,programLog:k,vertexShader:{log:q,prefix:m},fragmentShader:{log:$,prefix:f}})}s.deleteShader(A),s.deleteShader(E),L=new gr(s,_),b=W0(s,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,N0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}let ng=0;class ig{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new sg(t),e.set(t,n)),n}}class sg{constructor(t){this.id=ng++,this.code=t,this.usedTimes=0}}function rg(i,t,e,n,s,r,o){const a=new ql,c=new ig,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,P,z,N){const G=z.fog,k=N.geometry,q=b.isMeshStandardMaterial?z.environment:null,$=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),W=$&&$.mapping===Er?$.image.height:null,rt=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,_t=lt!==void 0?lt.length:0;let Nt=0;k.morphAttributes.position!==void 0&&(Nt=1),k.morphAttributes.normal!==void 0&&(Nt=2),k.morphAttributes.color!==void 0&&(Nt=3);let Yt,qt,te,tt;if(rt){const ce=yn[rt];Yt=ce.vertexShader,qt=ce.fragmentShader}else Yt=b.vertexShader,qt=b.fragmentShader,c.update(b),te=c.getVertexShaderID(b),tt=c.getFragmentShaderID(b);const st=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Lt=N.isInstancedMesh===!0,Tt=N.isBatchedMesh===!0,jt=!!b.map,ae=!!b.matcap,I=!!$,nt=!!b.aoMap,et=!!b.lightMap,j=!!b.bumpMap,Q=!!b.normalMap,pt=!!b.displacementMap,ot=!!b.emissiveMap,xt=!!b.metalnessMap,Vt=!!b.roughnessMap,Bt=b.anisotropy>0,S=b.clearcoat>0,x=b.dispersion>0,U=b.iridescence>0,H=b.sheen>0,K=b.transmission>0,X=Bt&&!!b.anisotropyMap,gt=S&&!!b.clearcoatMap,ct=S&&!!b.clearcoatNormalMap,It=S&&!!b.clearcoatRoughnessMap,Dt=U&&!!b.iridescenceMap,ht=U&&!!b.iridescenceThicknessMap,bt=H&&!!b.sheenColorMap,Ht=H&&!!b.sheenRoughnessMap,Ft=!!b.specularMap,St=!!b.specularColorMap,Kt=!!b.specularIntensityMap,F=K&&!!b.transmissionMap,mt=K&&!!b.thicknessMap,Mt=!!b.gradientMap,Ct=!!b.alphaMap,ut=b.alphaTest>0,it=!!b.alphaHash,Ut=!!b.extensions;let Zt=jn;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Zt=i.toneMapping);const xe={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:Yt,fragmentShader:qt,defines:b.defines,customVertexShaderID:te,customFragmentShaderID:tt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Tt,batchingColor:Tt&&N._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&N.instanceColor!==null,instancingMorph:Lt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:es,alphaToCoverage:!!b.alphaToCoverage,map:jt,matcap:ae,envMap:I,envMapMode:I&&$.mapping,envMapCubeUVHeight:W,aoMap:nt,lightMap:et,bumpMap:j,normalMap:Q,displacementMap:d&&pt,emissiveMap:ot,normalMapObjectSpace:Q&&b.normalMapType===Mu,normalMapTangentSpace:Q&&b.normalMapType===Ca,metalnessMap:xt,roughnessMap:Vt,anisotropy:Bt,anisotropyMap:X,clearcoat:S,clearcoatMap:gt,clearcoatNormalMap:ct,clearcoatRoughnessMap:It,dispersion:x,iridescence:U,iridescenceMap:Dt,iridescenceThicknessMap:ht,sheen:H,sheenColorMap:bt,sheenRoughnessMap:Ht,specularMap:Ft,specularColorMap:St,specularIntensityMap:Kt,transmission:K,transmissionMap:F,thicknessMap:mt,gradientMap:Mt,opaque:b.transparent===!1&&b.blending===gi&&b.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ut,alphaHash:it,combine:b.combine,mapUv:jt&&_(b.map.channel),aoMapUv:nt&&_(b.aoMap.channel),lightMapUv:et&&_(b.lightMap.channel),bumpMapUv:j&&_(b.bumpMap.channel),normalMapUv:Q&&_(b.normalMap.channel),displacementMapUv:pt&&_(b.displacementMap.channel),emissiveMapUv:ot&&_(b.emissiveMap.channel),metalnessMapUv:xt&&_(b.metalnessMap.channel),roughnessMapUv:Vt&&_(b.roughnessMap.channel),anisotropyMapUv:X&&_(b.anisotropyMap.channel),clearcoatMapUv:gt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&_(b.sheenRoughnessMap.channel),specularMapUv:Ft&&_(b.specularMap.channel),specularColorMapUv:St&&_(b.specularColorMap.channel),specularIntensityMapUv:Kt&&_(b.specularIntensityMap.channel),transmissionMapUv:F&&_(b.transmissionMap.channel),thicknessMapUv:mt&&_(b.thicknessMap.channel),alphaMapUv:Ct&&_(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Q||Bt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(jt||Ct),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Nt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:jt&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===fe,decodeVideoTextureEmissive:ot&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===hn,flipSided:b.side===ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function f(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(w(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const M=g[b.type];let P;if(M){const z=yn[M];P=$u.clone(z.uniforms)}else P=b.uniforms;return P}function A(b,M){let P;for(let z=0,N=h.length;z<N;z++){const G=h[z];if(G.cacheKey===M){P=G,++P.usedTimes;break}}return P===void 0&&(P=new eg(i,M,b,r),h.push(P)),P}function E(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:L}}function og(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ag(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ml(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,g,_,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function a(u,d,p,g,_,m){const f=o(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,_,m){const f=o(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||ag),n.length>1&&n.sort(d||ml),s.length>1&&s.sort(d||ml)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function cg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new gl,i.set(n,[o])):s>=r.length?(o=new gl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function lg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Xt};break;case"SpotLight":e={position:new D,direction:new D,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function hg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ug=0;function dg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fg(i){const t=new lg,e=hg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new _e,o=new _e;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,w=0,y=0,v=0,A=0,E=0,R=0;l.sort(dg);for(let b=0,M=l.length;b<M;b++){const P=l[b],z=P.color,N=P.intensity,G=P.distance,k=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*N,u+=z.g*N,d+=z.b*N;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],N);R++}else if(P.isDirectionalLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,W=e.get(P);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=q,p++}else if(P.isSpotLight){const q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(z).multiplyScalar(N),q.distance=G,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[_]=q;const $=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,$.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=$.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=k,v++}_++}else if(P.isRectAreaLight){const q=t.get(P);q.color.copy(z).multiplyScalar(N),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=q,m++}else if(P.isPointLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const $=P.shadow,W=e.get(P);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=q,g++}else if(P.isHemisphereLight){const q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(N),q.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[f]=q,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==w||L.numPointShadows!==y||L.numSpotShadows!==v||L.numSpotMaps!==A||L.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=w,L.numPointShadows=y,L.numSpotShadows=v,L.numSpotMaps=A,L.numLightProbes=R,n.version=ug++)}function c(l,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){const y=l[f];if(y.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function _l(i){const t=new fg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function pg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new _l(i),t.set(s,[a])):r>=o.length?(a=new _l(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gg=`uniform sampler2D shadow_pass;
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
}`;function _g(i,t,e){let n=new Ia;const s=new vt,r=new vt,o=new pe,a=new kd({depthPacking:vu}),c=new Hd,l={},h=e.maxTextureSize,u={[ti]:ke,[ke]:ti,[hn]:hn},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:mg,fragmentShader:gg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ie;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new J(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ll;let f=this.type;this.render=function(E,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Jn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const N=f!==zn&&this.type===zn,G=f===zn&&this.type!==zn;for(let k=0,q=E.length;k<q;k++){const $=E[k],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const rt=W.getFrameExtents();if(s.multiply(rt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,W.mapSize.y=r.y)),W.map===null||N===!0||G===!0){const _t=this.type!==zn?{minFilter:en,magFilter:en}:{};W.map!==null&&W.map.dispose(),W.map=new vi(s.x,s.y,_t),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const lt=W.getViewportCount();for(let _t=0;_t<lt;_t++){const Nt=W.getViewport(_t);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),z.viewport(o),W.updateMatrices($,_t),n=W.getFrustum(),v(R,L,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===zn&&w(W,L),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,P)};function w(E,R){const L=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new vi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,L,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,L,p,_,null)}function y(E,R,L,b){let M=null;const P=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const z=M.uuid,N=R.uuid;let G=l[z];G===void 0&&(G={},l[z]=G);let k=G[N];k===void 0&&(k=M.clone(),G[N]=k,R.addEventListener("dispose",A)),M=k}if(M.visible=R.visible,M.wireframe=R.wireframe,b===zn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=i.properties.get(M);z.light=L}return M}function v(E,R,L,b,M){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===zn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const N=t.update(E),G=E.material;if(Array.isArray(G)){const k=N.groups;for(let q=0,$=k.length;q<$;q++){const W=k[q],rt=G[W.materialIndex];if(rt&&rt.visible){const lt=y(E,rt,b,M);E.onBeforeShadow(i,E,R,L,N,lt,W),i.renderBufferDirect(L,null,N,lt,E,W),E.onAfterShadow(i,E,R,L,N,lt,W)}}}else if(G.visible){const k=y(E,G,b,M);E.onBeforeShadow(i,E,R,L,N,k,null),i.renderBufferDirect(L,null,N,k,E,null),E.onAfterShadow(i,E,R,L,N,k,null)}}const z=E.children;for(let N=0,G=z.length;N<G;N++)v(z[N],R,L,b,M)}function A(E){E.target.removeEventListener("dispose",A);for(const L in l){const b=l[L],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const xg={[bo]:Eo,[To]:Co,[Ao]:Po,[ji]:Ro,[Eo]:bo,[Co]:To,[Po]:Ao,[Ro]:ji};function vg(i,t){function e(){let F=!1;const mt=new pe;let Mt=null;const Ct=new pe(0,0,0,0);return{setMask:function(ut){Mt!==ut&&!F&&(i.colorMask(ut,ut,ut,ut),Mt=ut)},setLocked:function(ut){F=ut},setClear:function(ut,it,Ut,Zt,xe){xe===!0&&(ut*=Zt,it*=Zt,Ut*=Zt),mt.set(ut,it,Ut,Zt),Ct.equals(mt)===!1&&(i.clearColor(ut,it,Ut,Zt),Ct.copy(mt))},reset:function(){F=!1,Mt=null,Ct.set(-1,0,0,0)}}}function n(){let F=!1,mt=!1,Mt=null,Ct=null,ut=null;return{setReversed:function(it){if(mt!==it){const Ut=t.get("EXT_clip_control");it?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),mt=it;const Zt=ut;ut=null,this.setClear(Zt)}},getReversed:function(){return mt},setTest:function(it){it?st(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(it){Mt!==it&&!F&&(i.depthMask(it),Mt=it)},setFunc:function(it){if(mt&&(it=xg[it]),Ct!==it){switch(it){case bo:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=it}},setLocked:function(it){F=it},setClear:function(it){ut!==it&&(mt&&(it=1-it),i.clearDepth(it),ut=it)},reset:function(){F=!1,Mt=null,Ct=null,ut=null,mt=!1}}}function s(){let F=!1,mt=null,Mt=null,Ct=null,ut=null,it=null,Ut=null,Zt=null,xe=null;return{setTest:function(ce){F||(ce?st(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(ce){mt!==ce&&!F&&(i.stencilMask(ce),mt=ce)},setFunc:function(ce,Pn,vn){(Mt!==ce||Ct!==Pn||ut!==vn)&&(i.stencilFunc(ce,Pn,vn),Mt=ce,Ct=Pn,ut=vn)},setOp:function(ce,Pn,vn){(it!==ce||Ut!==Pn||Zt!==vn)&&(i.stencilOp(ce,Pn,vn),it=ce,Ut=Pn,Zt=vn)},setLocked:function(ce){F=ce},setClear:function(ce){xe!==ce&&(i.clearStencil(ce),xe=ce)},reset:function(){F=!1,mt=null,Mt=null,Ct=null,ut=null,it=null,Ut=null,Zt=null,xe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,y=null,v=null,A=null,E=null,R=new Xt(0,0,0),L=0,b=!1,M=null,P=null,z=null,N=null,G=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,$=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=$>=2);let rt=null,lt={};const _t=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Yt=new pe().fromArray(_t),qt=new pe().fromArray(Nt);function te(F,mt,Mt,Ct){const ut=new Uint8Array(4),it=i.createTexture();i.bindTexture(F,it),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<Mt;Ut++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(mt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return it}const tt={};tt[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(ji),j(!1),Q(uc),st(i.CULL_FACE),nt(Jn);function st(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function At(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Lt(F,mt){return u[F]!==mt?(i.bindFramebuffer(F,mt),u[F]=mt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Tt(F,mt){let Mt=p,Ct=!1;if(F){Mt=d.get(mt),Mt===void 0&&(Mt=[],d.set(mt,Mt));const ut=F.textures;if(Mt.length!==ut.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Ut=ut.length;it<Ut;it++)Mt[it]=i.COLOR_ATTACHMENT0+it;Mt.length=ut.length,Ct=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(Mt)}function jt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const ae={[ui]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};ae[Zh]=i.MIN,ae[$h]=i.MAX;const I={[Kh]:i.ZERO,[Jh]:i.ONE,[jh]:i.SRC_COLOR,[So]:i.SRC_ALPHA,[su]:i.SRC_ALPHA_SATURATE,[nu]:i.DST_COLOR,[tu]:i.DST_ALPHA,[Qh]:i.ONE_MINUS_SRC_COLOR,[wo]:i.ONE_MINUS_SRC_ALPHA,[iu]:i.ONE_MINUS_DST_COLOR,[eu]:i.ONE_MINUS_DST_ALPHA,[ru]:i.CONSTANT_COLOR,[ou]:i.ONE_MINUS_CONSTANT_COLOR,[au]:i.CONSTANT_ALPHA,[cu]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(F,mt,Mt,Ct,ut,it,Ut,Zt,xe,ce){if(F===Jn){_===!0&&(At(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),F!==Xh){if(F!==m||ce!==b){if((f!==ui||v!==ui)&&(i.blendEquation(i.FUNC_ADD),f=ui,v=ui),ce)switch(F){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yo:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,y=null,A=null,E=null,R.set(0,0,0),L=0,m=F,b=ce}return}ut=ut||mt,it=it||Mt,Ut=Ut||Ct,(mt!==f||ut!==v)&&(i.blendEquationSeparate(ae[mt],ae[ut]),f=mt,v=ut),(Mt!==w||Ct!==y||it!==A||Ut!==E)&&(i.blendFuncSeparate(I[Mt],I[Ct],I[it],I[Ut]),w=Mt,y=Ct,A=it,E=Ut),(Zt.equals(R)===!1||xe!==L)&&(i.blendColor(Zt.r,Zt.g,Zt.b,xe),R.copy(Zt),L=xe),m=F,b=!1}function et(F,mt){F.side===hn?At(i.CULL_FACE):st(i.CULL_FACE);let Mt=F.side===ke;mt&&(Mt=!Mt),j(Mt),F.blending===gi&&F.transparent===!1?nt(Jn):nt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Ct=F.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ot(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function Q(F){F!==Gh?(st(i.CULL_FACE),F!==P&&(F===uc?i.cullFace(i.BACK):F===Wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),P=F}function pt(F){F!==z&&(q&&i.lineWidth(F),z=F)}function ot(F,mt,Mt){F?(st(i.POLYGON_OFFSET_FILL),(N!==mt||G!==Mt)&&(i.polygonOffset(mt,Mt),N=mt,G=Mt)):At(i.POLYGON_OFFSET_FILL)}function xt(F){F?st(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Vt(F){F===void 0&&(F=i.TEXTURE0+k-1),rt!==F&&(i.activeTexture(F),rt=F)}function Bt(F,mt,Mt){Mt===void 0&&(rt===null?Mt=i.TEXTURE0+k-1:Mt=rt);let Ct=lt[Mt];Ct===void 0&&(Ct={type:void 0,texture:void 0},lt[Mt]=Ct),(Ct.type!==F||Ct.texture!==mt)&&(rt!==Mt&&(i.activeTexture(Mt),rt=Mt),i.bindTexture(F,mt||tt[F]),Ct.type=F,Ct.texture=mt)}function S(){const F=lt[rt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(F){Yt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Yt.copy(F))}function Ht(F){qt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),qt.copy(F))}function Ft(F,mt){let Mt=l.get(mt);Mt===void 0&&(Mt=new WeakMap,l.set(mt,Mt));let Ct=Mt.get(F);Ct===void 0&&(Ct=i.getUniformBlockIndex(mt,F.name),Mt.set(F,Ct))}function St(F,mt){const Ct=l.get(mt).get(F);c.get(mt)!==Ct&&(i.uniformBlockBinding(mt,Ct,F.__bindingPointIndex),c.set(mt,Ct))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,lt={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,y=null,v=null,A=null,E=null,R=new Xt(0,0,0),L=0,b=!1,M=null,P=null,z=null,N=null,G=null,Yt.set(0,0,i.canvas.width,i.canvas.height),qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:At,bindFramebuffer:Lt,drawBuffers:Tt,useProgram:jt,setBlending:nt,setMaterial:et,setFlipSided:j,setCullFace:Q,setLineWidth:pt,setPolygonOffset:ot,setScissorTest:xt,activeTexture:Vt,bindTexture:Bt,unbindTexture:S,compressedTexImage2D:x,compressedTexImage3D:U,texImage2D:Dt,texImage3D:ht,updateUBOMapping:Ft,uniformBlockBinding:St,texStorage2D:ct,texStorage3D:It,texSubImage2D:H,texSubImage3D:K,compressedTexSubImage2D:X,compressedTexSubImage3D:gt,scissor:bt,viewport:Ht,reset:Kt}}function Mg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return p?new OffscreenCanvas(S,x):yr("canvas")}function _(S,x,U){let H=1;const K=Bt(S);if((K.width>U||K.height>U)&&(H=U/Math.max(K.width,K.height)),H<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const X=Math.floor(H*K.width),gt=Math.floor(H*K.height);u===void 0&&(u=g(X,gt));const ct=x?g(X,gt):u;return ct.width=X,ct.height=gt,ct.getContext("2d").drawImage(S,0,0,X,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+gt+")."),ct}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),S;return S}function m(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function w(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(S,x,U,H,K=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let X=x;if(x===i.RED&&(U===i.FLOAT&&(X=i.R32F),U===i.HALF_FLOAT&&(X=i.R16F),U===i.UNSIGNED_BYTE&&(X=i.R8)),x===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.R8UI),U===i.UNSIGNED_SHORT&&(X=i.R16UI),U===i.UNSIGNED_INT&&(X=i.R32UI),U===i.BYTE&&(X=i.R8I),U===i.SHORT&&(X=i.R16I),U===i.INT&&(X=i.R32I)),x===i.RG&&(U===i.FLOAT&&(X=i.RG32F),U===i.HALF_FLOAT&&(X=i.RG16F),U===i.UNSIGNED_BYTE&&(X=i.RG8)),x===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RG8UI),U===i.UNSIGNED_SHORT&&(X=i.RG16UI),U===i.UNSIGNED_INT&&(X=i.RG32UI),U===i.BYTE&&(X=i.RG8I),U===i.SHORT&&(X=i.RG16I),U===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGB8UI),U===i.UNSIGNED_SHORT&&(X=i.RGB16UI),U===i.UNSIGNED_INT&&(X=i.RGB32UI),U===i.BYTE&&(X=i.RGB8I),U===i.SHORT&&(X=i.RGB16I),U===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),U===i.UNSIGNED_INT&&(X=i.RGBA32UI),U===i.BYTE&&(X=i.RGBA8I),U===i.SHORT&&(X=i.RGBA16I),U===i.INT&&(X=i.RGBA32I)),x===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),x===i.RGBA){const gt=K?vr:re.getTransfer(H);U===i.FLOAT&&(X=i.RGBA32F),U===i.HALF_FLOAT&&(X=i.RGBA16F),U===i.UNSIGNED_BYTE&&(X=gt===fe?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(S,x){let U;return S?x===null||x===xi||x===As?U=i.DEPTH24_STENCIL8:x===wn?U=i.DEPTH32F_STENCIL8:x===Ts&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===xi||x===As?U=i.DEPTH_COMPONENT24:x===wn?U=i.DEPTH_COMPONENT32F:x===Ts&&(U=i.DEPTH_COMPONENT16),U}function A(S,x){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==en&&S.minFilter!==Sn?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function E(S){const x=S.target;x.removeEventListener("dispose",E),L(x),x.isVideoTexture&&h.delete(x)}function R(S){const x=S.target;x.removeEventListener("dispose",R),M(x)}function L(S){const x=n.get(S);if(x.__webglInit===void 0)return;const U=S.source,H=d.get(U);if(H){const K=H[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(S),Object.keys(H).length===0&&d.delete(U)}n.remove(S)}function b(S){const x=n.get(S);i.deleteTexture(x.__webglTexture);const U=S.source,H=d.get(U);delete H[x.__cacheKey],o.memory.textures--}function M(S){const x=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(x.__webglFramebuffer[H]))for(let K=0;K<x.__webglFramebuffer[H].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[H][K]);else i.deleteFramebuffer(x.__webglFramebuffer[H]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[H])}else{if(Array.isArray(x.__webglFramebuffer))for(let H=0;H<x.__webglFramebuffer.length;H++)i.deleteFramebuffer(x.__webglFramebuffer[H]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let H=0;H<x.__webglColorRenderbuffer.length;H++)x.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[H]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const U=S.textures;for(let H=0,K=U.length;H<K;H++){const X=n.get(U[H]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(U[H])}n.remove(S)}let P=0;function z(){P=0}function N(){const S=P;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),P+=1,S}function G(S){const x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function k(S,x){const U=n.get(S);if(S.isVideoTexture&&xt(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&U.__version!==S.version){const H=S.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(U,S,x);return}}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+x)}function q(S,x){const U=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){tt(U,S,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+x)}function $(S,x){const U=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){tt(U,S,x);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+x)}function W(S,x){const U=n.get(S);if(S.version>0&&U.__version!==S.version){st(U,S,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+x)}const rt={[xr]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},lt={[en]:i.NEAREST,[_u]:i.NEAREST_MIPMAP_NEAREST,[Os]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Nr]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},_t={[yu]:i.NEVER,[Au]:i.ALWAYS,[Su]:i.LESS,[Vl]:i.LEQUAL,[wu]:i.EQUAL,[Tu]:i.GEQUAL,[bu]:i.GREATER,[Eu]:i.NOTEQUAL};function Nt(S,x){if(x.type===wn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Sn||x.magFilter===Nr||x.magFilter===Os||x.magFilter===mi||x.minFilter===Sn||x.minFilter===Nr||x.minFilter===Os||x.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,rt[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,rt[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,rt[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,lt[x.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,lt[x.minFilter]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,_t[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===en||x.minFilter!==Os&&x.minFilter!==mi||x.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Yt(S,x){let U=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",E));const H=x.source;let K=d.get(H);K===void 0&&(K={},d.set(H,K));const X=G(x);if(X!==S.__cacheKey){K[X]===void 0&&(K[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),K[X].usedTimes++;const gt=K[S.__cacheKey];gt!==void 0&&(K[S.__cacheKey].usedTimes--,gt.usedTimes===0&&b(x)),S.__cacheKey=X,S.__webglTexture=K[X].texture}return U}function qt(S,x,U){return Math.floor(Math.floor(S/U)/x)}function te(S,x,U,H){const X=S.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,U,H,x.data);else{X.sort((ht,bt)=>ht.start-bt.start);let gt=0;for(let ht=1;ht<X.length;ht++){const bt=X[gt],Ht=X[ht],Ft=bt.start+bt.count,St=qt(Ht.start,x.width,4),Kt=qt(bt.start,x.width,4);Ht.start<=Ft+1&&St===Kt&&qt(Ht.start+Ht.count-1,x.width,4)===St?bt.count=Math.max(bt.count,Ht.start+Ht.count-bt.start):(++gt,X[gt]=Ht)}X.length=gt+1;const ct=i.getParameter(i.UNPACK_ROW_LENGTH),It=i.getParameter(i.UNPACK_SKIP_PIXELS),Dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ht=0,bt=X.length;ht<bt;ht++){const Ht=X[ht],Ft=Math.floor(Ht.start/4),St=Math.ceil(Ht.count/4),Kt=Ft%x.width,F=Math.floor(Ft/x.width),mt=St,Mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Kt,F,mt,Mt,U,H,x.data)}S.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function tt(S,x,U){let H=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(H=i.TEXTURE_3D);const K=Yt(S,x),X=x.source;e.bindTexture(H,S.__webglTexture,i.TEXTURE0+U);const gt=n.get(X);if(X.version!==gt.__version||K===!0){e.activeTexture(i.TEXTURE0+U);const ct=re.getPrimaries(re.workingColorSpace),It=x.colorSpace===On?null:re.getPrimaries(x.colorSpace),Dt=x.colorSpace===On||ct===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ht=_(x.image,!1,s.maxTextureSize);ht=Vt(x,ht);const bt=r.convert(x.format,x.colorSpace),Ht=r.convert(x.type);let Ft=y(x.internalFormat,bt,Ht,x.colorSpace,x.isVideoTexture);Nt(H,x);let St;const Kt=x.mipmaps,F=x.isVideoTexture!==!0,mt=gt.__version===void 0||K===!0,Mt=X.dataReady,Ct=A(x,ht);if(x.isDepthTexture)Ft=v(x.format===Cs,x.type),mt&&(F?e.texStorage2D(i.TEXTURE_2D,1,Ft,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Ft,ht.width,ht.height,0,bt,Ht,null));else if(x.isDataTexture)if(Kt.length>0){F&&mt&&e.texStorage2D(i.TEXTURE_2D,Ct,Ft,Kt[0].width,Kt[0].height);for(let ut=0,it=Kt.length;ut<it;ut++)St=Kt[ut],F?Mt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,St.width,St.height,bt,Ht,St.data):e.texImage2D(i.TEXTURE_2D,ut,Ft,St.width,St.height,0,bt,Ht,St.data);x.generateMipmaps=!1}else F?(mt&&e.texStorage2D(i.TEXTURE_2D,Ct,Ft,ht.width,ht.height),Mt&&te(x,ht,bt,Ht)):e.texImage2D(i.TEXTURE_2D,0,Ft,ht.width,ht.height,0,bt,Ht,ht.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){F&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Ft,Kt[0].width,Kt[0].height,ht.depth);for(let ut=0,it=Kt.length;ut<it;ut++)if(St=Kt[ut],x.format!==xn)if(bt!==null)if(F){if(Mt)if(x.layerUpdates.size>0){const Ut=Zc(St.width,St.height,x.format,x.type);for(const Zt of x.layerUpdates){const xe=St.data.subarray(Zt*Ut/St.data.BYTES_PER_ELEMENT,(Zt+1)*Ut/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Zt,St.width,St.height,1,bt,xe)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,St.width,St.height,ht.depth,bt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,Ft,St.width,St.height,ht.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,St.width,St.height,ht.depth,bt,Ht,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,Ft,St.width,St.height,ht.depth,0,bt,Ht,St.data)}else{F&&mt&&e.texStorage2D(i.TEXTURE_2D,Ct,Ft,Kt[0].width,Kt[0].height);for(let ut=0,it=Kt.length;ut<it;ut++)St=Kt[ut],x.format!==xn?bt!==null?F?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,St.width,St.height,bt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,Ft,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Mt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,St.width,St.height,bt,Ht,St.data):e.texImage2D(i.TEXTURE_2D,ut,Ft,St.width,St.height,0,bt,Ht,St.data)}else if(x.isDataArrayTexture)if(F){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Ft,ht.width,ht.height,ht.depth),Mt)if(x.layerUpdates.size>0){const ut=Zc(ht.width,ht.height,x.format,x.type);for(const it of x.layerUpdates){const Ut=ht.data.subarray(it*ut/ht.data.BYTES_PER_ELEMENT,(it+1)*ut/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ht.width,ht.height,1,bt,Ht,Ut)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,bt,Ht,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,ht.width,ht.height,ht.depth,0,bt,Ht,ht.data);else if(x.isData3DTexture)F?(mt&&e.texStorage3D(i.TEXTURE_3D,Ct,Ft,ht.width,ht.height,ht.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,bt,Ht,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,ht.width,ht.height,ht.depth,0,bt,Ht,ht.data);else if(x.isFramebufferTexture){if(mt)if(F)e.texStorage2D(i.TEXTURE_2D,Ct,Ft,ht.width,ht.height);else{let ut=ht.width,it=ht.height;for(let Ut=0;Ut<Ct;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Ft,ut,it,0,bt,Ht,null),ut>>=1,it>>=1}}else if(Kt.length>0){if(F&&mt){const ut=Bt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,Ft,ut.width,ut.height)}for(let ut=0,it=Kt.length;ut<it;ut++)St=Kt[ut],F?Mt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,bt,Ht,St):e.texImage2D(i.TEXTURE_2D,ut,Ft,bt,Ht,St);x.generateMipmaps=!1}else if(F){if(mt){const ut=Bt(ht);e.texStorage2D(i.TEXTURE_2D,Ct,Ft,ut.width,ut.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Ht,ht)}else e.texImage2D(i.TEXTURE_2D,0,Ft,bt,Ht,ht);m(x)&&f(H),gt.__version=X.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function st(S,x,U){if(x.image.length!==6)return;const H=Yt(S,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+U);const X=n.get(K);if(K.version!==X.__version||H===!0){e.activeTexture(i.TEXTURE0+U);const gt=re.getPrimaries(re.workingColorSpace),ct=x.colorSpace===On?null:re.getPrimaries(x.colorSpace),It=x.colorSpace===On||gt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Dt=x.isCompressedTexture||x.image[0].isCompressedTexture,ht=x.image[0]&&x.image[0].isDataTexture,bt=[];for(let it=0;it<6;it++)!Dt&&!ht?bt[it]=_(x.image[it],!0,s.maxCubemapSize):bt[it]=ht?x.image[it].image:x.image[it],bt[it]=Vt(x,bt[it]);const Ht=bt[0],Ft=r.convert(x.format,x.colorSpace),St=r.convert(x.type),Kt=y(x.internalFormat,Ft,St,x.colorSpace),F=x.isVideoTexture!==!0,mt=X.__version===void 0||H===!0,Mt=K.dataReady;let Ct=A(x,Ht);Nt(i.TEXTURE_CUBE_MAP,x);let ut;if(Dt){F&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Kt,Ht.width,Ht.height);for(let it=0;it<6;it++){ut=bt[it].mipmaps;for(let Ut=0;Ut<ut.length;Ut++){const Zt=ut[Ut];x.format!==xn?Ft!==null?F?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,0,0,Zt.width,Zt.height,Ft,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,Kt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,0,0,Zt.width,Zt.height,Ft,St,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,Kt,Zt.width,Zt.height,0,Ft,St,Zt.data)}}}else{if(ut=x.mipmaps,F&&mt){ut.length>0&&Ct++;const it=Bt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Kt,it.width,it.height)}for(let it=0;it<6;it++)if(ht){F?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,bt[it].width,bt[it].height,Ft,St,bt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,bt[it].width,bt[it].height,0,Ft,St,bt[it].data);for(let Ut=0;Ut<ut.length;Ut++){const xe=ut[Ut].image[it].image;F?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,0,0,xe.width,xe.height,Ft,St,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,Kt,xe.width,xe.height,0,Ft,St,xe.data)}}else{F?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ft,St,bt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,Ft,St,bt[it]);for(let Ut=0;Ut<ut.length;Ut++){const Zt=ut[Ut];F?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,0,0,Ft,St,Zt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,Kt,Ft,St,Zt.image[it])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),X.__version=K.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function At(S,x,U,H,K,X){const gt=r.convert(U.format,U.colorSpace),ct=r.convert(U.type),It=y(U.internalFormat,gt,ct,U.colorSpace),Dt=n.get(x),ht=n.get(U);if(ht.__renderTarget=x,!Dt.__hasExternalTextures){const bt=Math.max(1,x.width>>X),Ht=Math.max(1,x.height>>X);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,X,It,bt,Ht,x.depth,0,gt,ct,null):e.texImage2D(K,X,It,bt,Ht,0,gt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),ot(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,K,ht.__webglTexture,0,pt(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,K,ht.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(S,x,U){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){const H=x.depthTexture,K=H&&H.isDepthTexture?H.type:null,X=v(x.stencilBuffer,K),gt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=pt(x);ot(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,X,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,S)}else{const H=x.textures;for(let K=0;K<H.length;K++){const X=H[K],gt=r.convert(X.format,X.colorSpace),ct=r.convert(X.type),It=y(X.internalFormat,gt,ct,X.colorSpace),Dt=pt(x);U&&ot(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,It,x.width,x.height):ot(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,It,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,It,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=n.get(x.depthTexture);H.__renderTarget=x,(!H.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),k(x.depthTexture,0);const K=H.__webglTexture,X=pt(x);if(x.depthTexture.format===Rs)ot(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===Cs)ot(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function jt(S){const x=n.get(S),U=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){const H=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),H){const K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,H.removeEventListener("dispose",K)};H.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=H}if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");const H=S.texture.mipmaps;H&&H.length>0?Tt(x.__webglFramebuffer[0],S):Tt(x.__webglFramebuffer,S)}else if(U){x.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[H]),x.__webglDepthbuffer[H]===void 0)x.__webglDepthbuffer[H]=i.createRenderbuffer(),Lt(x.__webglDepthbuffer[H],S,!1);else{const K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,X)}}else{const H=S.texture.mipmaps;if(H&&H.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Lt(x.__webglDepthbuffer,S,!1);else{const K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(S,x,U){const H=n.get(S);x!==void 0&&At(H.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&jt(S)}function I(S){const x=S.texture,U=n.get(S),H=n.get(x);S.addEventListener("dispose",R);const K=S.textures,X=S.isWebGLCubeRenderTarget===!0,gt=K.length>1;if(gt||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=x.version,o.memory.textures++),X){U.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer[ct]=[];for(let It=0;It<x.mipmaps.length;It++)U.__webglFramebuffer[ct][It]=i.createFramebuffer()}else U.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer=[];for(let ct=0;ct<x.mipmaps.length;ct++)U.__webglFramebuffer[ct]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(gt)for(let ct=0,It=K.length;ct<It;ct++){const Dt=n.get(K[ct]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&ot(S)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ct=0;ct<K.length;ct++){const It=K[ct];U.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[ct]);const Dt=r.convert(It.format,It.colorSpace),ht=r.convert(It.type),bt=y(It.internalFormat,Dt,ht,It.colorSpace,S.isXRRenderTarget===!0),Ht=pt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,bt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,U.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(U.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,x);for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0)for(let It=0;It<x.mipmaps.length;It++)At(U.__webglFramebuffer[ct][It],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It);else At(U.__webglFramebuffer[ct],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let ct=0,It=K.length;ct<It;ct++){const Dt=K[ct],ht=n.get(Dt);let bt=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(bt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ht.__webglTexture),Nt(bt,Dt),At(U.__webglFramebuffer,S,Dt,i.COLOR_ATTACHMENT0+ct,bt,0),m(Dt)&&f(bt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ct=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,H.__webglTexture),Nt(ct,x),x.mipmaps&&x.mipmaps.length>0)for(let It=0;It<x.mipmaps.length;It++)At(U.__webglFramebuffer[It],S,x,i.COLOR_ATTACHMENT0,ct,It);else At(U.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,ct,0);m(x)&&f(ct),e.unbindTexture()}S.depthBuffer&&jt(S)}function nt(S){const x=S.textures;for(let U=0,H=x.length;U<H;U++){const K=x[U];if(m(K)){const X=w(S),gt=n.get(K).__webglTexture;e.bindTexture(X,gt),f(X),e.unbindTexture()}}}const et=[],j=[];function Q(S){if(S.samples>0){if(ot(S)===!1){const x=S.textures,U=S.width,H=S.height;let K=i.COLOR_BUFFER_BIT;const X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(S),ct=x.length>1;if(ct)for(let Dt=0;Dt<x.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);const It=S.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Dt=0;Dt<x.length;Dt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Dt]);const ht=n.get(x[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,U,H,0,0,U,H,K,i.NEAREST),c===!0&&(et.length=0,j.length=0,et.push(i.COLOR_ATTACHMENT0+Dt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(et.push(X),j.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let Dt=0;Dt<x.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Dt]);const ht=n.get(x[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){const x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function pt(S){return Math.min(s.maxSamples,S.samples)}function ot(S){const x=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function xt(S){const x=o.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function Vt(S,x){const U=S.colorSpace,H=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||U!==es&&U!==On&&(re.getTransfer(U)===fe?(H!==xn||K!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),x}function Bt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=z,this.setTexture2D=k,this.setTexture2DArray=q,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=ae,this.setupRenderTarget=I,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ot}function yg(i,t){function e(n,s=On){let r;const o=re.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ol)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nl)return i.BYTE;if(n===Fl)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===Sa)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Ns)return i.HALF_FLOAT;if(n===Bl)return i.ALPHA;if(n===kl)return i.RGB;if(n===xn)return i.RGBA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===Ea)return i.RED;if(n===Ta)return i.RED_INTEGER;if(n===Hl)return i.RG;if(n===Aa)return i.RG_INTEGER;if(n===Ra)return i.RGBA_INTEGER;if(n===dr||n===fr||n===pr||n===mr)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===No||n===Fo||n===zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===Bo)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ko)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===$o||n===Ko||n===Jo||n===jo||n===Qo||n===ta)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ho)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ta)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ea||n===na||n===ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ea)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sa||n===ra||n===oa||n===aa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===aa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wg=`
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

}`;class bg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new eh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Rn({vertexShader:Sg,fragmentShader:wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new J(new Ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Eg extends ss{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new bg,f={},w=e.getContextAttributes();let y=null,v=null;const A=[],E=[],R=new vt;let L=null;const b=new tn;b.viewport=new pe;const M=new tn;M.viewport=new pe;const P=[b,M],z=new Xd;let N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let st=A[tt];return st===void 0&&(st=new so,A[tt]=st),st.getTargetRaySpace()},this.getControllerGrip=function(tt){let st=A[tt];return st===void 0&&(st=new so,A[tt]=st),st.getGripSpace()},this.getHand=function(tt){let st=A[tt];return st===void 0&&(st=new so,A[tt]=st),st.getHandSpace()};function k(tt){const st=E.indexOf(tt.inputSource);if(st===-1)return;const At=A[st];At!==void 0&&(At.update(tt.inputSource,tt.frame,l||o),At.dispatchEvent({type:tt.type,data:tt.inputSource}))}function q(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",$);for(let tt=0;tt<A.length;tt++){const st=E[tt];st!==null&&(E[tt]=null,A[tt].disconnect(st))}N=null,G=null,m.reset();for(const tt in f)delete f[tt];t.setRenderTarget(y),p=null,d=null,u=null,s=null,v=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",q),s.addEventListener("inputsourceschange",$),w.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Lt=null,Tt=null;w.depth&&(Tt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=w.stencil?Cs:Rs,Lt=w.stencil?As:xi);const jt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(jt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new vi(d.textureWidth,d.textureHeight,{format:xn,type:An,depthTexture:new th(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const At={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new vi(p.framebufferWidth,p.framebufferHeight,{format:xn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(tt){for(let st=0;st<tt.removed.length;st++){const At=tt.removed[st],Lt=E.indexOf(At);Lt>=0&&(E[Lt]=null,A[Lt].disconnect(At))}for(let st=0;st<tt.added.length;st++){const At=tt.added[st];let Lt=E.indexOf(At);if(Lt===-1){for(let jt=0;jt<A.length;jt++)if(jt>=E.length){E.push(At),Lt=jt;break}else if(E[jt]===null){E[jt]=At,Lt=jt;break}if(Lt===-1)break}const Tt=A[Lt];Tt&&Tt.connect(At)}}const W=new D,rt=new D;function lt(tt,st,At){W.setFromMatrixPosition(st.matrixWorld),rt.setFromMatrixPosition(At.matrixWorld);const Lt=W.distanceTo(rt),Tt=st.projectionMatrix.elements,jt=At.projectionMatrix.elements,ae=Tt[14]/(Tt[10]-1),I=Tt[14]/(Tt[10]+1),nt=(Tt[9]+1)/Tt[5],et=(Tt[9]-1)/Tt[5],j=(Tt[8]-1)/Tt[0],Q=(jt[8]+1)/jt[0],pt=ae*j,ot=ae*Q,xt=Lt/(-j+Q),Vt=xt*-j;if(st.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Vt),tt.translateZ(xt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Tt[10]===-1)tt.projectionMatrix.copy(st.projectionMatrix),tt.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Bt=ae+xt,S=I+xt,x=pt-Vt,U=ot+(Lt-Vt),H=nt*I/S*Bt,K=et*I/S*Bt;tt.projectionMatrix.makePerspective(x,U,H,K,Bt,S),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function _t(tt,st){st===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(st.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let st=tt.near,At=tt.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(At=m.depthFar)),z.near=M.near=b.near=st,z.far=M.far=b.far=At,(N!==z.near||G!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),N=z.near,G=z.far),z.layers.mask=tt.layers.mask|6,b.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;const Lt=tt.parent,Tt=z.cameras;_t(z,Lt);for(let jt=0;jt<Tt.length;jt++)_t(Tt[jt],Lt);Tt.length===2?lt(z,b,M):z.projectionMatrix.copy(b.projectionMatrix),Nt(tt,z,Lt)};function Nt(tt,st,At){At===null?tt.matrix.copy(st.matrixWorld):(tt.matrix.copy(At.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(st.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(st.projectionMatrix),tt.projectionMatrixInverse.copy(st.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=ca*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(tt){return f[tt]};let Yt=null;function qt(tt,st){if(h=st.getViewerPose(l||o),g=st,h!==null){const At=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Lt=!1;At.length!==z.cameras.length&&(z.cameras.length=0,Lt=!0);for(let I=0;I<At.length;I++){const nt=At[I];let et=null;if(p!==null)et=p.getViewport(nt);else{const Q=u.getViewSubImage(d,nt);et=Q.viewport,I===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let j=P[I];j===void 0&&(j=new tn,j.layers.enable(I),j.viewport=new pe,P[I]=j),j.matrix.fromArray(nt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(nt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(et.x,et.y,et.width,et.height),I===0&&(z.matrix.copy(j.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Lt===!0&&z.cameras.push(j)}const Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const I=u.getDepthInformation(At[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(Tt&&Tt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<At.length;I++){const nt=At[I].camera;if(nt){let et=f[nt];et||(et=new eh,f[nt]=et);const j=u.getCameraImage(nt);et.sourceTexture=j}}}}for(let At=0;At<A.length;At++){const Lt=E[At],Tt=A[At];Lt!==null&&Tt!==void 0&&Tt.update(Lt,st,l||o)}Yt&&Yt(tt,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const te=new mh;te.setAnimationLoop(qt),this.setAnimationLoop=function(tt){Yt=tt},this.dispose=function(){}}}const ci=new Ze,Tg=new _e;function Ag(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Kl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ke&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ke&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const w=t.get(f),y=w.envMap,v=w.envMapRotation;y&&(m.envMap.value=y,ci.copy(v),ci.x*=-1,ci.y*=-1,ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(ci)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ke&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,y){const v=y.program;n.uniformBlockBinding(w,v)}function l(w,y){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",m));const A=y.program;n.updateUBOMapping(w,A);const E=t.render.frame;r[w.id]!==E&&(d(w),r[w.id]=E)}function h(w){const y=u();w.__bindingPointIndex=y;const v=i.createBuffer(),A=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const y=s[w.id],v=w.uniforms,A=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,R=v.length;E<R;E++){const L=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,M=L.length;b<M;b++){const P=L[b];if(p(P,E,b,A)===!0){const z=P.__offset,N=Array.isArray(P.value)?P.value:[P.value];let G=0;for(let k=0;k<N.length;k++){const q=N[k],$=_(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,z+G,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,y,v,A){const E=w.value,R=y+"_"+v;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{const L=A[R];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return A[R]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(w){const y=w.uniforms;let v=0;const A=16;for(let R=0,L=y.length;R<L;R++){const b=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,P=b.length;M<P;M++){const z=b[M],N=Array.isArray(z.value)?z.value:[z.value];for(let G=0,k=N.length;G<k;G++){const q=N[G],$=_(q),W=v%A,rt=W%$.boundary,lt=W+rt;v+=rt,lt!==0&&A-lt<$.storage&&(v+=A-lt),z.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=$.storage}}}const E=v%A;return E>0&&(v+=A-E),w.__size=v,w.__cache={},this}function _(w){const y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){const y=w.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}class Cg{constructor(t={}){const{canvas:e=Cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const w=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=We;let E=0,R=0,L=null,b=-1,M=null;const P=new pe,z=new pe;let N=null;const G=new Xt(0);let k=0,q=e.width,$=e.height,W=1,rt=null,lt=null;const _t=new pe(0,0,q,$),Nt=new pe(0,0,q,$);let Yt=!1;const qt=new Ia;let te=!1,tt=!1;const st=new _e,At=new D,Lt=new pe,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function ae(){return L===null?W:1}let I=n;function nt(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ma}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ut,!1),I===null){const B="webgl2";if(I=nt(B,T),I===null)throw nt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let et,j,Q,pt,ot,xt,Vt,Bt,S,x,U,H,K,X,gt,ct,It,Dt,ht,bt,Ht,Ft,St,Kt;function F(){et=new Bm(I),et.init(),Ft=new yg(I,et),j=new Im(I,et,t,Ft),Q=new vg(I,et),j.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),pt=new Vm(I),ot=new og,xt=new Mg(I,et,Q,ot,j,Ft,pt),Vt=new Um(v),Bt=new Om(v),S=new Yd(I),St=new Pm(I,S),x=new km(I,S,pt,St),U=new Wm(I,x,S,pt),ht=new Gm(I,j,xt),ct=new Dm(ot),H=new rg(v,Vt,Bt,et,j,St,ct),K=new Ag(v,ot),X=new cg,gt=new pg(et),Dt=new Cm(v,Vt,Bt,Q,U,p,c),It=new _g(v,U,j),Kt=new Rg(I,pt,j,Q),bt=new Lm(I,et,pt),Ht=new Hm(I,et,pt),pt.programs=H.programs,v.capabilities=j,v.extensions=et,v.properties=ot,v.renderLists=X,v.shadowMap=It,v.state=Q,v.info=pt}F();const mt=new Eg(v,I);this.xr=mt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(q,$,!1))},this.getSize=function(T){return T.set(q,$)},this.setSize=function(T,B,Y=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,$=B,e.width=Math.floor(T*W),e.height=Math.floor(B*W),Y===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(q*W,$*W).floor()},this.setDrawingBufferSize=function(T,B,Y){q=T,$=B,W=Y,e.width=Math.floor(T*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(_t)},this.setViewport=function(T,B,Y,Z){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,B,Y,Z),Q.viewport(P.copy(_t).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Nt)},this.setScissor=function(T,B,Y,Z){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,B,Y,Z),Q.scissor(z.copy(Nt).multiplyScalar(W).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(T){Q.setScissorTest(Yt=T)},this.setOpaqueSort=function(T){rt=T},this.setTransparentSort=function(T){lt=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Y=!0){let Z=0;if(T){let V=!1;if(L!==null){const dt=L.texture.format;V=dt===Ra||dt===Aa||dt===Ta}if(V){const dt=L.texture.type,wt=dt===An||dt===xi||dt===Ts||dt===As||dt===wa||dt===ba,Pt=Dt.getClearColor(),Rt=Dt.getClearAlpha(),kt=Pt.r,Gt=Pt.g,zt=Pt.b;wt?(g[0]=kt,g[1]=Gt,g[2]=zt,g[3]=Rt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=kt,_[1]=Gt,_[2]=zt,_[3]=Rt,I.clearBufferiv(I.COLOR,0,_))}else Z|=I.COLOR_BUFFER_BIT}B&&(Z|=I.DEPTH_BUFFER_BIT),Y&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Dt.dispose(),X.dispose(),gt.dispose(),ot.dispose(),Vt.dispose(),Bt.dispose(),U.dispose(),St.dispose(),Kt.dispose(),H.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",vn),mt.removeEventListener("sessionend",rc),ei.stop()};function Mt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=pt.autoReset,B=It.enabled,Y=It.autoUpdate,Z=It.needsUpdate,V=It.type;F(),pt.autoReset=T,It.enabled=B,It.autoUpdate=Y,It.needsUpdate=Z,It.type=V}function ut(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function it(T){const B=T.target;B.removeEventListener("dispose",it),Ut(B)}function Ut(T){Zt(T),ot.remove(T)}function Zt(T){const B=ot.get(T).programs;B!==void 0&&(B.forEach(function(Y){H.releaseProgram(Y)}),T.isShaderMaterial&&H.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Y,Z,V,dt){B===null&&(B=Tt);const wt=V.isMesh&&V.matrixWorld.determinant()<0,Pt=zh(T,B,Y,Z,V);Q.setMaterial(Z,wt);let Rt=Y.index,kt=1;if(Z.wireframe===!0){if(Rt=x.getWireframeAttribute(Y),Rt===void 0)return;kt=2}const Gt=Y.drawRange,zt=Y.attributes.position;let ie=Gt.start*kt,de=(Gt.start+Gt.count)*kt;dt!==null&&(ie=Math.max(ie,dt.start*kt),de=Math.min(de,(dt.start+dt.count)*kt)),Rt!==null?(ie=Math.max(ie,0),de=Math.min(de,Rt.count)):zt!=null&&(ie=Math.max(ie,0),de=Math.min(de,zt.count));const Ee=de-ie;if(Ee<0||Ee===1/0)return;St.setup(V,Z,Pt,Y,Rt);let ve,me=bt;if(Rt!==null&&(ve=S.get(Rt),me=Ht,me.setIndex(ve)),V.isMesh)Z.wireframe===!0?(Q.setLineWidth(Z.wireframeLinewidth*ae()),me.setMode(I.LINES)):me.setMode(I.TRIANGLES);else if(V.isLine){let Ot=Z.linewidth;Ot===void 0&&(Ot=1),Q.setLineWidth(Ot*ae()),V.isLineSegments?me.setMode(I.LINES):V.isLineLoop?me.setMode(I.LINE_LOOP):me.setMode(I.LINE_STRIP)}else V.isPoints?me.setMode(I.POINTS):V.isSprite&&me.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))me.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ot=V._multiDrawStarts,Me=V._multiDrawCounts,se=V._multiDrawCount,$e=Rt?S.get(Rt).bytesPerElement:1,Ei=ot.get(Z).currentProgram.getUniforms();for(let Ke=0;Ke<se;Ke++)Ei.setValue(I,"_gl_DrawID",Ke),me.render(Ot[Ke]/$e,Me[Ke])}else if(V.isInstancedMesh)me.renderInstances(ie,Ee,V.count);else if(Y.isInstancedBufferGeometry){const Ot=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Me=Math.min(Y.instanceCount,Ot);me.renderInstances(ie,Ee,Me)}else me.render(ie,Ee)};function xe(T,B,Y){T.transparent===!0&&T.side===hn&&T.forceSinglePass===!1?(T.side=ke,T.needsUpdate=!0,zs(T,B,Y),T.side=ti,T.needsUpdate=!0,zs(T,B,Y),T.side=hn):zs(T,B,Y)}this.compile=function(T,B,Y=null){Y===null&&(Y=T),f=gt.get(Y),f.init(B),y.push(f),Y.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),T!==Y&&T.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),f.setupLights();const Z=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const dt=V.material;if(dt)if(Array.isArray(dt))for(let wt=0;wt<dt.length;wt++){const Pt=dt[wt];xe(Pt,Y,V),Z.add(Pt)}else xe(dt,Y,V),Z.add(dt)}),f=y.pop(),Z},this.compileAsync=function(T,B,Y=null){const Z=this.compile(T,B,Y);return new Promise(V=>{function dt(){if(Z.forEach(function(wt){ot.get(wt).currentProgram.isReady()&&Z.delete(wt)}),Z.size===0){V(T);return}setTimeout(dt,10)}et.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ce=null;function Pn(T){ce&&ce(T)}function vn(){ei.stop()}function rc(){ei.start()}const ei=new mh;ei.setAnimationLoop(Pn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(T){ce=T,mt.setAnimationLoop(T),T===null?ei.stop():ei.start()},mt.addEventListener("sessionstart",vn),mt.addEventListener("sessionend",rc),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(B),B=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,L),f=gt.get(T,y.length),f.init(B),y.push(f),st.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),qt.setFromProjectionMatrix(st,bn,B.reversedDepth),tt=this.localClippingEnabled,te=ct.init(this.clippingPlanes,tt),m=X.get(T,w.length),m.init(),w.push(m),mt.enabled===!0&&mt.isPresenting===!0){const dt=v.xr.getDepthSensingMesh();dt!==null&&Dr(dt,B,-1/0,v.sortObjects)}Dr(T,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(rt,lt),jt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,jt&&Dt.addToRenderList(m,T),this.info.render.frame++,te===!0&&ct.beginShadows();const Y=f.state.shadowsArray;It.render(Y,T,B),te===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,V=m.transmissive;if(f.setupLights(),B.isArrayCamera){const dt=B.cameras;if(V.length>0)for(let wt=0,Pt=dt.length;wt<Pt;wt++){const Rt=dt[wt];ac(Z,V,T,Rt)}jt&&Dt.render(T);for(let wt=0,Pt=dt.length;wt<Pt;wt++){const Rt=dt[wt];oc(m,T,Rt,Rt.viewport)}}else V.length>0&&ac(Z,V,T,B),jt&&Dt.render(T),oc(m,T,B);L!==null&&R===0&&(xt.updateMultisampleRenderTarget(L),xt.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(v,T,B),St.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(f=y[y.length-1],te===!0&&ct.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Dr(T,B,Y,Z){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||qt.intersectsSprite(T)){Z&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(st);const wt=U.update(T),Pt=T.material;Pt.visible&&m.push(T,wt,Pt,Y,Lt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||qt.intersectsObject(T))){const wt=U.update(T),Pt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Lt.copy(wt.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(st)),Array.isArray(Pt)){const Rt=wt.groups;for(let kt=0,Gt=Rt.length;kt<Gt;kt++){const zt=Rt[kt],ie=Pt[zt.materialIndex];ie&&ie.visible&&m.push(T,wt,ie,Y,Lt.z,zt)}}else Pt.visible&&m.push(T,wt,Pt,Y,Lt.z,null)}}const dt=T.children;for(let wt=0,Pt=dt.length;wt<Pt;wt++)Dr(dt[wt],B,Y,Z)}function oc(T,B,Y,Z){const V=T.opaque,dt=T.transmissive,wt=T.transparent;f.setupLightsView(Y),te===!0&&ct.setGlobalState(v.clippingPlanes,Y),Z&&Q.viewport(P.copy(Z)),V.length>0&&Fs(V,B,Y),dt.length>0&&Fs(dt,B,Y),wt.length>0&&Fs(wt,B,Y),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function ac(T,B,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new vi(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Ns:An,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const dt=f.state.transmissionRenderTarget[Z.id],wt=Z.viewport||P;dt.setSize(wt.z*v.transmissionResolutionScale,wt.w*v.transmissionResolutionScale);const Pt=v.getRenderTarget(),Rt=v.getActiveCubeFace(),kt=v.getActiveMipmapLevel();v.setRenderTarget(dt),v.getClearColor(G),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),jt&&Dt.render(Y);const Gt=v.toneMapping;v.toneMapping=jn;const zt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),te===!0&&ct.setGlobalState(v.clippingPlanes,Z),Fs(T,Y,Z),xt.updateMultisampleRenderTarget(dt),xt.updateRenderTargetMipmap(dt),et.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let de=0,Ee=B.length;de<Ee;de++){const ve=B[de],me=ve.object,Ot=ve.geometry,Me=ve.material,se=ve.group;if(Me.side===hn&&me.layers.test(Z.layers)){const $e=Me.side;Me.side=ke,Me.needsUpdate=!0,cc(me,Y,Z,Ot,Me,se),Me.side=$e,Me.needsUpdate=!0,ie=!0}}ie===!0&&(xt.updateMultisampleRenderTarget(dt),xt.updateRenderTargetMipmap(dt))}v.setRenderTarget(Pt,Rt,kt),v.setClearColor(G,k),zt!==void 0&&(Z.viewport=zt),v.toneMapping=Gt}function Fs(T,B,Y){const Z=B.isScene===!0?B.overrideMaterial:null;for(let V=0,dt=T.length;V<dt;V++){const wt=T[V],Pt=wt.object,Rt=wt.geometry,kt=wt.group;let Gt=wt.material;Gt.allowOverride===!0&&Z!==null&&(Gt=Z),Pt.layers.test(Y.layers)&&cc(Pt,B,Y,Rt,Gt,kt)}}function cc(T,B,Y,Z,V,dt){T.onBeforeRender(v,B,Y,Z,V,dt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(v,B,Y,Z,T,dt),V.transparent===!0&&V.side===hn&&V.forceSinglePass===!1?(V.side=ke,V.needsUpdate=!0,v.renderBufferDirect(Y,B,Z,V,T,dt),V.side=ti,V.needsUpdate=!0,v.renderBufferDirect(Y,B,Z,V,T,dt),V.side=hn):v.renderBufferDirect(Y,B,Z,V,T,dt),T.onAfterRender(v,B,Y,Z,V,dt)}function zs(T,B,Y){B.isScene!==!0&&(B=Tt);const Z=ot.get(T),V=f.state.lights,dt=f.state.shadowsArray,wt=V.state.version,Pt=H.getParameters(T,V.state,dt,B,Y),Rt=H.getProgramCacheKey(Pt);let kt=Z.programs;Z.environment=T.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(T.isMeshStandardMaterial?Bt:Vt).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",it),kt=new Map,Z.programs=kt);let Gt=kt.get(Rt);if(Gt!==void 0){if(Z.currentProgram===Gt&&Z.lightsStateVersion===wt)return hc(T,Pt),Gt}else Pt.uniforms=H.getUniforms(T),T.onBeforeCompile(Pt,v),Gt=H.acquireProgram(Pt,Rt),kt.set(Rt,Gt),Z.uniforms=Pt.uniforms;const zt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=ct.uniform),hc(T,Pt),Z.needsLights=Bh(T),Z.lightsStateVersion=wt,Z.needsLights&&(zt.ambientLightColor.value=V.state.ambient,zt.lightProbe.value=V.state.probe,zt.directionalLights.value=V.state.directional,zt.directionalLightShadows.value=V.state.directionalShadow,zt.spotLights.value=V.state.spot,zt.spotLightShadows.value=V.state.spotShadow,zt.rectAreaLights.value=V.state.rectArea,zt.ltc_1.value=V.state.rectAreaLTC1,zt.ltc_2.value=V.state.rectAreaLTC2,zt.pointLights.value=V.state.point,zt.pointLightShadows.value=V.state.pointShadow,zt.hemisphereLights.value=V.state.hemi,zt.directionalShadowMap.value=V.state.directionalShadowMap,zt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,zt.spotShadowMap.value=V.state.spotShadowMap,zt.spotLightMatrix.value=V.state.spotLightMatrix,zt.spotLightMap.value=V.state.spotLightMap,zt.pointShadowMap.value=V.state.pointShadowMap,zt.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=Gt,Z.uniformsList=null,Gt}function lc(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=gr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function hc(T,B){const Y=ot.get(T);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function zh(T,B,Y,Z,V){B.isScene!==!0&&(B=Tt),xt.resetTextureUnits();const dt=B.fog,wt=Z.isMeshStandardMaterial?B.environment:null,Pt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:es,Rt=(Z.isMeshStandardMaterial?Bt:Vt).get(Z.envMap||wt),kt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Gt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),zt=!!Y.morphAttributes.position,ie=!!Y.morphAttributes.normal,de=!!Y.morphAttributes.color;let Ee=jn;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ee=v.toneMapping);const ve=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,me=ve!==void 0?ve.length:0,Ot=ot.get(Z),Me=f.state.lights;if(te===!0&&(tt===!0||T!==M)){const Ve=T===M&&Z.id===b;ct.setState(Z,T,Ve)}let se=!1;Z.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Me.state.version||Ot.outputColorSpace!==Pt||V.isBatchedMesh&&Ot.batching===!1||!V.isBatchedMesh&&Ot.batching===!0||V.isBatchedMesh&&Ot.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ot.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ot.instancing===!1||!V.isInstancedMesh&&Ot.instancing===!0||V.isSkinnedMesh&&Ot.skinning===!1||!V.isSkinnedMesh&&Ot.skinning===!0||V.isInstancedMesh&&Ot.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ot.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ot.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ot.instancingMorph===!1&&V.morphTexture!==null||Ot.envMap!==Rt||Z.fog===!0&&Ot.fog!==dt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ct.numPlanes||Ot.numIntersection!==ct.numIntersection)||Ot.vertexAlphas!==kt||Ot.vertexTangents!==Gt||Ot.morphTargets!==zt||Ot.morphNormals!==ie||Ot.morphColors!==de||Ot.toneMapping!==Ee||Ot.morphTargetsCount!==me)&&(se=!0):(se=!0,Ot.__version=Z.version);let $e=Ot.currentProgram;se===!0&&($e=zs(Z,B,V));let Ei=!1,Ke=!1,cs=!1;const ye=$e.getUniforms(),rn=Ot.uniforms;if(Q.useProgram($e.program)&&(Ei=!0,Ke=!0,cs=!0),Z.id!==b&&(b=Z.id,Ke=!0),Ei||M!==T){Q.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ye.setValue(I,"projectionMatrix",T.projectionMatrix),ye.setValue(I,"viewMatrix",T.matrixWorldInverse);const Xe=ye.map.cameraPosition;Xe!==void 0&&Xe.setValue(I,At.setFromMatrixPosition(T.matrixWorld)),j.logarithmicDepthBuffer&&ye.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ye.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Ke=!0,cs=!0)}if(V.isSkinnedMesh){ye.setOptional(I,V,"bindMatrix"),ye.setOptional(I,V,"bindMatrixInverse");const Ve=V.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ye.setValue(I,"boneTexture",Ve.boneTexture,xt))}V.isBatchedMesh&&(ye.setOptional(I,V,"batchingTexture"),ye.setValue(I,"batchingTexture",V._matricesTexture,xt),ye.setOptional(I,V,"batchingIdTexture"),ye.setValue(I,"batchingIdTexture",V._indirectTexture,xt),ye.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&ye.setValue(I,"batchingColorTexture",V._colorsTexture,xt));const on=Y.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&ht.update(V,Y,$e),(Ke||Ot.receiveShadow!==V.receiveShadow)&&(Ot.receiveShadow=V.receiveShadow,ye.setValue(I,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(rn.envMap.value=Rt,rn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),Ke&&(ye.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&Oh(rn,cs),dt&&Z.fog===!0&&K.refreshFogUniforms(rn,dt),K.refreshMaterialUniforms(rn,Z,W,$,f.state.transmissionRenderTarget[T.id]),gr.upload(I,lc(Ot),rn,xt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(gr.upload(I,lc(Ot),rn,xt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ye.setValue(I,"center",V.center),ye.setValue(I,"modelViewMatrix",V.modelViewMatrix),ye.setValue(I,"normalMatrix",V.normalMatrix),ye.setValue(I,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Ve=Z.uniformsGroups;for(let Xe=0,Ur=Ve.length;Xe<Ur;Xe++){const ni=Ve[Xe];Kt.update(ni,$e),Kt.bind(ni,$e)}}return $e}function Oh(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Bh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,B,Y){const Z=ot.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ot.get(T.texture).__webglTexture=B,ot.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const Y=ot.get(T);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0};const kh=I.createFramebuffer();this.setRenderTarget=function(T,B=0,Y=0){L=T,E=B,R=Y;let Z=!0,V=null,dt=!1,wt=!1;if(T){const Rt=ot.get(T);if(Rt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Rt.__webglFramebuffer===void 0)xt.setupRenderTarget(T);else if(Rt.__hasExternalTextures)xt.rebindTextures(T,ot.get(T.texture).__webglTexture,ot.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const zt=T.depthTexture;if(Rt.__boundDepthTexture!==zt){if(zt!==null&&ot.has(zt)&&(T.width!==zt.image.width||T.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(T)}}const kt=T.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(wt=!0);const Gt=ot.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[B])?V=Gt[B][Y]:V=Gt[B],dt=!0):T.samples>0&&xt.useMultisampledRTT(T)===!1?V=ot.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?V=Gt[Y]:V=Gt,P.copy(T.viewport),z.copy(T.scissor),N=T.scissorTest}else P.copy(_t).multiplyScalar(W).floor(),z.copy(Nt).multiplyScalar(W).floor(),N=Yt;if(Y!==0&&(V=kh),Q.bindFramebuffer(I.FRAMEBUFFER,V)&&Z&&Q.drawBuffers(T,V),Q.viewport(P),Q.scissor(z),Q.setScissorTest(N),dt){const Rt=ot.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Rt.__webglTexture,Y)}else if(wt){const Rt=B;for(let kt=0;kt<T.textures.length;kt++){const Gt=ot.get(T.textures[kt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+kt,Gt.__webglTexture,Y,Rt)}}else if(T!==null&&Y!==0){const Rt=ot.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Rt.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(T,B,Y,Z,V,dt,wt,Pt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){Q.bindFramebuffer(I.FRAMEBUFFER,Rt);try{const kt=T.textures[Pt],Gt=kt.format,zt=kt.type;if(!j.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Z&&Y>=0&&Y<=T.height-V&&(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pt),I.readPixels(B,Y,Z,V,Ft.convert(Gt),Ft.convert(zt),dt))}finally{const kt=L!==null?ot.get(L).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,B,Y,Z,V,dt,wt,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt)if(B>=0&&B<=T.width-Z&&Y>=0&&Y<=T.height-V){Q.bindFramebuffer(I.FRAMEBUFFER,Rt);const kt=T.textures[Pt],Gt=kt.format,zt=kt.type;if(!j.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ie),I.bufferData(I.PIXEL_PACK_BUFFER,dt.byteLength,I.STREAM_READ),T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pt),I.readPixels(B,Y,Z,V,Ft.convert(Gt),Ft.convert(zt),0);const de=L!==null?ot.get(L).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,de);const Ee=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Pu(I,Ee,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ie),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,dt),I.deleteBuffer(ie),I.deleteSync(Ee),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Y=0){const Z=Math.pow(2,-Y),V=Math.floor(T.image.width*Z),dt=Math.floor(T.image.height*Z),wt=B!==null?B.x:0,Pt=B!==null?B.y:0;xt.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,wt,Pt,V,dt),Q.unbindTexture()};const Hh=I.createFramebuffer(),Vh=I.createFramebuffer();this.copyTextureToTexture=function(T,B,Y=null,Z=null,V=0,dt=null){dt===null&&(V!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=V,V=0):dt=0);let wt,Pt,Rt,kt,Gt,zt,ie,de,Ee;const ve=T.isCompressedTexture?T.mipmaps[dt]:T.image;if(Y!==null)wt=Y.max.x-Y.min.x,Pt=Y.max.y-Y.min.y,Rt=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,Gt=Y.min.y,zt=Y.isBox3?Y.min.z:0;else{const on=Math.pow(2,-V);wt=Math.floor(ve.width*on),Pt=Math.floor(ve.height*on),T.isDataArrayTexture?Rt=ve.depth:T.isData3DTexture?Rt=Math.floor(ve.depth*on):Rt=1,kt=0,Gt=0,zt=0}Z!==null?(ie=Z.x,de=Z.y,Ee=Z.z):(ie=0,de=0,Ee=0);const me=Ft.convert(B.format),Ot=Ft.convert(B.type);let Me;B.isData3DTexture?(xt.setTexture3D(B,0),Me=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(xt.setTexture2DArray(B,0),Me=I.TEXTURE_2D_ARRAY):(xt.setTexture2D(B,0),Me=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const se=I.getParameter(I.UNPACK_ROW_LENGTH),$e=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ei=I.getParameter(I.UNPACK_SKIP_PIXELS),Ke=I.getParameter(I.UNPACK_SKIP_ROWS),cs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ve.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ve.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,kt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Gt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,zt);const ye=T.isDataArrayTexture||T.isData3DTexture,rn=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const on=ot.get(T),Ve=ot.get(B),Xe=ot.get(on.__renderTarget),Ur=ot.get(Ve.__renderTarget);Q.bindFramebuffer(I.READ_FRAMEBUFFER,Xe.__webglFramebuffer),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ur.__webglFramebuffer);for(let ni=0;ni<Rt;ni++)ye&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.get(T).__webglTexture,V,zt+ni),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.get(B).__webglTexture,dt,Ee+ni)),I.blitFramebuffer(kt,Gt,wt,Pt,ie,de,wt,Pt,I.DEPTH_BUFFER_BIT,I.NEAREST);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||ot.has(T)){const on=ot.get(T),Ve=ot.get(B);Q.bindFramebuffer(I.READ_FRAMEBUFFER,Hh),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vh);for(let Xe=0;Xe<Rt;Xe++)ye?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,on.__webglTexture,V,zt+Xe):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,on.__webglTexture,V),rn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ve.__webglTexture,dt,Ee+Xe):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ve.__webglTexture,dt),V!==0?I.blitFramebuffer(kt,Gt,wt,Pt,ie,de,wt,Pt,I.COLOR_BUFFER_BIT,I.NEAREST):rn?I.copyTexSubImage3D(Me,dt,ie,de,Ee+Xe,kt,Gt,wt,Pt):I.copyTexSubImage2D(Me,dt,ie,de,kt,Gt,wt,Pt);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else rn?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Me,dt,ie,de,Ee,wt,Pt,Rt,me,Ot,ve.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Me,dt,ie,de,Ee,wt,Pt,Rt,me,ve.data):I.texSubImage3D(Me,dt,ie,de,Ee,wt,Pt,Rt,me,Ot,ve):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,dt,ie,de,wt,Pt,me,Ot,ve.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,dt,ie,de,ve.width,ve.height,me,ve.data):I.texSubImage2D(I.TEXTURE_2D,dt,ie,de,wt,Pt,me,Ot,ve);I.pixelStorei(I.UNPACK_ROW_LENGTH,se),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$e),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ei),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,cs),dt===0&&B.generateMipmaps&&I.generateMipmap(Me),Q.unbindTexture()},this.initRenderTarget=function(T){ot.get(T).__webglFramebuffer===void 0&&xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?xt.setTextureCube(T,0):T.isData3DTexture?xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?xt.setTexture2DArray(T,0):xt.setTexture2D(T,0),Q.unbindTexture()},this.resetState=function(){E=0,R=0,L=null,Q.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}class Pg extends Ql{constructor(){super();const t=new oe;t.deleteAttribute("uv");const e=new Wt({side:ke}),n=new Wt,s=new Zn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new J(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new la(t,n,6),a=new Te;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const c=new J(t,Hi(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new J(t,Hi(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new J(t,Hi(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new J(t,Hi(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const d=new J(t,Hi(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const p=new J(t,Hi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Hi(i){return new Bd({color:0,emissive:16777215,emissiveIntensity:i})}const En=[{id:"vanta",name:"VANTA GT",klass:"Grand Tourer · RWD",code:"V8-042",blurb:"Front-mid V8. Rear drive. Beautiful until it meets concrete.",power:520,mass:1480,rigidity:58,agility:88,accel:8.6,maxSpeed:64,brakePower:13.5,wheelbase:2.84,length:4.6,halfW:.96,massFactor:1,wheels:{radius:.345,width:.275,trackX:.835,frontZ:1.42,rearZ:-1.42,rim:"#c5cad1",caliper:"#ff5a1f",style:"double"},colors:[{name:"Solar Flare",hex:"#f25a1c"},{name:"Nardo Grey",hex:"#8c949c"},{name:"Deep Atlantic",hex:"#153a63"},{name:"Pearl",hex:"#e6e4dd"},{name:"Obsidian",hex:"#111317"}],twoTone:!0,stripe:!1,cladding:!1,profile:[{z:-2.3,w:.62,yb:.42,yBelt:.68,yTop:.8,wr:.38,crown:.02},{z:-2.18,w:.88,yb:.3,yBelt:.78,yTop:.88,wr:.62,crown:.025},{z:-1.85,w:.955,yb:.25,yBelt:.85,yTop:.95,wr:.78,crown:.03},{z:-1.48,w:.96,yb:.24,yBelt:.86,yTop:.99,wr:.74,crown:.035},{z:-1.12,w:.96,yb:.24,yBelt:.88,yTop:1.17,wr:.62,crown:.035},{z:-.72,w:.96,yb:.24,yBelt:.88,yTop:1.28,wr:.6,crown:.035},{z:-.15,w:.96,yb:.24,yBelt:.87,yTop:1.315,wr:.615,crown:.035},{z:.38,w:.96,yb:.24,yBelt:.86,yTop:1.29,wr:.63,crown:.035},{z:.78,w:.955,yb:.24,yBelt:.84,yTop:1.06,wr:.74,crown:.035},{z:1.02,w:.95,yb:.24,yBelt:.8,yTop:.93,wr:.82,crown:.04},{z:1.55,w:.945,yb:.24,yBelt:.75,yTop:.9,wr:.82,crown:.045},{z:2.02,w:.9,yb:.27,yBelt:.7,yTop:.84,wr:.76,crown:.035},{z:2.24,w:.82,yb:.32,yBelt:.64,yTop:.75,wr:.64,crown:.025},{z:2.3,w:.62,yb:.4,yBelt:.58,yTop:.68,wr:.46,crown:.02}],glass:{sideRear:[-1.16,-.31],bPillar:[-.31,-.25],sideFront:[-.25,.84],windshield:[.42,.99],rear:[-1.42,-.77],roof:[-.74,.37],sideTop:6.9,sideBottom:4.15},hood:[1.03,2.26],front:{lightX:.57,lightY:.665,lightZ:2.235,lightW:.42,lightH:.08,rotY:.25,rotX:-.18,grilleY:.4,grilleW:1.18,grilleH:.15,grilleZ:2.3,bumperY:.365,bumperZ:2.25,bumperW:1.82,bumperH:.26,bumperD:.26,bumperTrim:!1,splitterY:.21,splitterZ:2.2,splitterW:1.9,plateX:.43,plateY:.36},rear:{lightY:.755,lightZ:-2.275,lightW:1.52,lightH:.06,bumperY:.385,bumperZ:-2.22,bumperW:1.82,bumperH:.26,bumperD:.26,bumperTrim:!1,diffuserY:.27,diffuserZ:-2.25,exhaustY:.315,exhaustZ:-2.325,exhaustX:.52,plateY:.47,spoilerY:.985,spoilerZ:-2.06,spoilerW:1.46,spoilerD:.19},mirror:{z:.68,y:1.005,dx:.14},interior:{dashZ:.55,wheelX:-.36},deformScale:1},{id:"terra",name:"TERRA X",klass:"Performance SUV · AWD",code:"I6-480",blurb:"Two and a half tonnes of momentum. The barrier will notice.",power:480,mass:2180,rigidity:80,agility:64,accel:7,maxSpeed:58,brakePower:12,wheelbase:2.95,length:4.85,halfW:1,massFactor:1.22,wheels:{radius:.405,width:.3,trackX:.865,frontZ:1.5,rearZ:-1.44,rim:"#9aa1aa",caliper:"#ff3b1f",style:"split"},colors:[{name:"Forest",hex:"#254d3d"},{name:"Obsidian",hex:"#14171b"},{name:"Dune",hex:"#c7ae87"},{name:"Cobalt",hex:"#1c4480"},{name:"Chalk",hex:"#d9d8d2"}],twoTone:!1,stripe:!1,cladding:!0,roofRails:!0,profile:[{z:-2.425,w:.72,yb:.44,yBelt:.92,yTop:1.08,wr:.56,crown:.02},{z:-2.33,w:.95,yb:.34,yBelt:1.02,yTop:1.24,wr:.8,crown:.025},{z:-2.13,w:1,yb:.32,yBelt:1.06,yTop:1.7,wr:.78,crown:.04},{z:-1.55,w:1,yb:.32,yBelt:1.07,yTop:1.8,wr:.8,crown:.04},{z:-.9,w:1,yb:.32,yBelt:1.07,yTop:1.84,wr:.8,crown:.04},{z:-.15,w:1,yb:.32,yBelt:1.06,yTop:1.835,wr:.8,crown:.04},{z:.38,w:1,yb:.32,yBelt:1.05,yTop:1.79,wr:.8,crown:.04},{z:.78,w:1,yb:.32,yBelt:1.04,yTop:1.43,wr:.86,crown:.04},{z:.99,w:.995,yb:.32,yBelt:1.02,yTop:1.23,wr:.9,crown:.045},{z:1.56,w:.995,yb:.32,yBelt:.98,yTop:1.19,wr:.9,crown:.05},{z:2.12,w:.96,yb:.35,yBelt:.94,yTop:1.12,wr:.86,crown:.045},{z:2.36,w:.9,yb:.4,yBelt:.88,yTop:1.02,wr:.74,crown:.035},{z:2.425,w:.7,yb:.46,yBelt:.8,yTop:.94,wr:.54,crown:.025}],glass:{sideRear:[-2.06,-.31],bPillar:[-.31,-.25],sideFront:[-.25,.9],windshield:[.41,.96],rear:[-2.3,-2.14],roof:[-1.95,.37],sideTop:6.9,sideBottom:4.15},hood:[1,2.38],front:{lightX:.65,lightY:.955,lightZ:2.32,lightW:.42,lightH:.105,rotY:.3,rotX:-.13,grilleY:.86,grilleW:1.02,grilleH:.24,grilleZ:2.42,bumperY:.57,bumperZ:2.355,bumperW:1.94,bumperH:.38,bumperD:.28,bumperTrim:!0,splitterY:.36,splitterZ:2.41,splitterW:1.72,plateX:0,plateY:.58,skid:!0},rear:{lightY:1.075,lightZ:-2.385,lightW:1.68,lightH:.07,bumperY:.58,bumperZ:-2.34,bumperW:1.94,bumperH:.36,bumperD:.26,bumperTrim:!0,diffuserY:.38,diffuserZ:-2.4,exhaustY:.34,exhaustZ:-2.44,exhaustX:.62,plateY:.72,spoilerY:1.79,spoilerZ:-2.07,spoilerW:1.42,spoilerD:.2},mirror:{z:.62,y:1.25,dx:.14},interior:{dashZ:.6,wheelX:-.37},deformScale:1.08},{id:"kestrel",name:"KESTREL RS",klass:"Hot Hatch · FWD",code:"L4-310",blurb:"Light, eager and front-heavy. The pole is about to find out.",power:310,mass:1260,rigidity:50,agility:92,accel:8.1,maxSpeed:60,brakePower:14,wheelbase:2.5,length:4.08,halfW:.92,massFactor:.9,wheels:{radius:.33,width:.26,trackX:.8,frontZ:1.24,rearZ:-1.26,rim:"#d5d8dd",caliper:"#f2b100",style:"multi"},colors:[{name:"Racing Yellow",hex:"#f0b400"},{name:"Rosso",hex:"#c22026"},{name:"Glacier",hex:"#e7edf0"},{name:"Petrol",hex:"#15516c"},{name:"Midnight",hex:"#171b24"}],twoTone:!0,stripe:!0,cladding:!1,profile:[{z:-2.04,w:.64,yb:.4,yBelt:.78,yTop:.92,wr:.52,crown:.025},{z:-1.93,w:.88,yb:.28,yBelt:.88,yTop:1.18,wr:.76,crown:.03},{z:-1.65,w:.92,yb:.25,yBelt:.9,yTop:1.38,wr:.72,crown:.035},{z:-1.15,w:.92,yb:.24,yBelt:.9,yTop:1.45,wr:.71,crown:.035},{z:-.45,w:.92,yb:.24,yBelt:.89,yTop:1.46,wr:.71,crown:.035},{z:.1,w:.92,yb:.24,yBelt:.88,yTop:1.43,wr:.72,crown:.035},{z:.48,w:.915,yb:.24,yBelt:.86,yTop:1.17,wr:.78,crown:.035},{z:.7,w:.91,yb:.24,yBelt:.83,yTop:1,wr:.82,crown:.04},{z:1.3,w:.905,yb:.24,yBelt:.79,yTop:.96,wr:.81,crown:.045},{z:1.82,w:.87,yb:.28,yBelt:.73,yTop:.88,wr:.76,crown:.035},{z:2,w:.78,yb:.33,yBelt:.67,yTop:.79,wr:.62,crown:.025},{z:2.06,w:.6,yb:.4,yBelt:.61,yTop:.72,wr:.46,crown:.02}],glass:{sideRear:[-1.82,-.54],bPillar:[-.54,-.47],sideFront:[-.47,.58],windshield:[.14,.69],rear:[-1.96,-1.67],roof:[-1.6,.1],sideTop:6.9,sideBottom:4.15},hood:[.72,2.02],front:{lightX:.52,lightY:.7,lightZ:1.99,lightW:.34,lightH:.08,rotY:.2,rotX:-.12,grilleY:.55,grilleW:.72,grilleH:.14,grilleZ:2.055,bumperY:.395,bumperZ:2,bumperW:1.74,bumperH:.28,bumperD:.22,bumperTrim:!1,splitterY:.245,splitterZ:1.97,splitterW:1.8,plateX:.38,plateY:.395},rear:{lightY:.875,lightZ:-2.015,lightW:1.36,lightH:.075,bumperY:.4,bumperZ:-1.97,bumperW:1.74,bumperH:.28,bumperD:.22,bumperTrim:!1,diffuserY:.285,diffuserZ:-1.99,exhaustY:.3,exhaustZ:-2.075,exhaustX:.47,plateY:.5,spoilerY:1.48,spoilerZ:-1.7,spoilerW:1.34,spoilerD:.26},mirror:{z:.48,y:1.04,dx:.14},interior:{dashZ:.4,wheelX:-.35},deformScale:.94}],_s=new D;function cn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;_s.copy(t),_s[n]=0,_s.normalize();const l=.5*o/(o+a),h=1-_s.angleTo(i)/c;return Math.sign(_s[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Cr extends oe{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new D,l=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,_=new D,m=.5/o;for(let f=0,w=0;f<u.length;f+=3,w+=2)switch(c.fromArray(u,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[f+0]=h.x*Math.sign(c.x)+l.x*r,u[f+1]=h.y*Math.sign(c.y)+l.y*r,u[f+2]=h.z*Math.sign(c.z)+l.z*r,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/g)){case 0:_.set(1,0,0),p[w+0]=cn(_,l,"z","y",r,n),p[w+1]=1-cn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),p[w+0]=1-cn(_,l,"z","y",r,n),p[w+1]=1-cn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),p[w+0]=1-cn(_,l,"x","z",r,t),p[w+1]=cn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),p[w+0]=1-cn(_,l,"x","z",r,t),p[w+1]=1-cn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),p[w+0]=1-cn(_,l,"x","y",r,t),p[w+1]=1-cn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),p[w+0]=cn(_,l,"x","y",r,t),p[w+1]=1-cn(_,l,"y","x",r,e);break}}static fromJSON(t){return new Cr(t.width,t.height,t.depth,t.segments,t.radius)}}const xl=(i,t,e)=>Math.max(t,Math.min(e,i)),Mn=(i,t,e)=>i+(t-i)*e;function Lg(i,t){const e=i.length,n=[],s=[];for(let o=0;o<e-1;o++)n[o]=i[o+1]-i[o],s[o]=(t[o+1]-t[o])/n[o];const r=new Array(e).fill(0);for(let o=1;o<e-1;o++)if(s[o-1]*s[o]<=0)r[o]=0;else{const a=2*n[o]+n[o-1],c=n[o]+2*n[o-1];r[o]=(a+c)/(a/s[o-1]+c/s[o])}return r[0]=s[0],r[e-1]=s[e-2],r}const vl=["w","yb","yBelt","yTop","wr","crown"];function Ig(i){const t=i.profile,e=t.map(g=>g.z),n=e[0],s=e[e.length-1],r={};for(const g of vl)r[g]={ys:t.map(_=>_[g]),m:Lg(e,t.map(_=>_[g]))};function o(g){g=xl(g,n,s);let _=0;for(;_<t.length-2&&g>e[_+1];)_++;const m=e[_+1]-e[_],f=xl((g-e[_])/m,0,1),w=f*f,y=w*f,v=2*y-3*w+1,A=y-2*w+f,E=-2*y+3*w,R=y-w,L={z:g};for(const b of vl){const M=r[b];L[b]=v*M.ys[_]+A*m*M.m[_]+E*M.ys[_+1]+R*m*M.m[_+1]}return L.w=Math.max(.12,L.w),L.wr=Math.max(.08,L.wr),L.yb=Math.max(.12,L.yb),L.crown=Math.max(.005,L.crown),L}function a(g){const{w:_,yb:m,yBelt:f,yTop:w,wr:y,crown:v}=g,A=[[0,m],[_*.54,m],[_*.9,m+.012],[_,Mn(m,f,.42)],[_,f],[Mn(_,y,.24),Mn(f,w,.36)],[Mn(_,y,.66),Mn(f,w,.78)],[y,w],[y*.55,w+v*.72],[0,w+v]],E=A.slice();for(let R=8;R>=1;R--)E.push([-A[R][0],A[R][1]]);return E.push(E[0].slice()),E}function c(g,_){const m=a(o(g)),f=(_%18+18)%18,w=Math.floor(f),y=f-w,v=m[w],A=m[(w+1)%18];return new D(Mn(v[0],A[0],y),Mn(v[1],A[1],y),g)}function l(g,_){const w=c(g,_+.22).sub(c(g,_-.22)),y=c(g+.025,_).sub(c(g-.025,_));return w.cross(y).normalize()}function h(g){return o(g).w}function u(g){const _=o(g);return _.yTop+_.crown}function d(g=64,_){const f=new Float32Array(g*19*3),w=new Float32Array(g*19*3),y=new Float32Array(g*19*2),v=[];for(let E=0;E<g;E++){const R=Mn(n,s,E/(g-1)),L=o(R),b=a(L);for(let M=0;M<19;M++){const P=E*19+M;f[P*3]=b[M][0],f[P*3+1]=b[M][1],f[P*3+2]=R,w[P*3]=_.r,w[P*3+1]=_.g,w[P*3+2]=_.b,y[P*2]=E/(g-1),y[P*2+1]=M/18}}for(let E=0;E<g-1;E++)for(let R=0;R<18;R++){const L=E*19+R,b=E*19+R+1,M=(E+1)*19+R,P=(E+1)*19+R+1;v.push(L,b,M,b,P,M)}const A=new Ie;return A.setAttribute("position",new we(f,3)),A.setAttribute("color",new we(w,3)),A.setAttribute("uv",new we(y,2)),A.setIndex(v),A.computeVertexNormals(),A}function p({zA:g,zB:_,rA:m,rB:f,offset:w=.012,nz:y=20,nr:v=8,color:A=null,normalOffset:E=!0}){const R=new Float32Array((y+1)*(v+1)*3),L=new Float32Array((y+1)*(v+1)*3),b=new Float32Array((y+1)*(v+1)*2),M=A?new Float32Array((y+1)*(v+1)*3):null,P=[],z=(G,k)=>G*(v+1)+k;for(let G=0;G<=y;G++){const k=Mn(g,_,G/y);for(let q=0;q<=v;q++){const $=Mn(m,f,q/v),W=l(k,$),rt=c(k,$);E&&rt.addScaledVector(W,w);const lt=z(G,q);R[lt*3]=rt.x,R[lt*3+1]=rt.y,R[lt*3+2]=rt.z,L[lt*3]=W.x,L[lt*3+1]=W.y,L[lt*3+2]=W.z,b[lt*2]=G/y,b[lt*2+1]=q/v,M&&(M[lt*3]=A.r,M[lt*3+1]=A.g,M[lt*3+2]=A.b)}}for(let G=0;G<y;G++)for(let k=0;k<v;k++){const q=z(G,k),$=z(G,k+1),W=z(G+1,k),rt=z(G+1,k+1);P.push(q,$,W,$,rt,W)}const N=new Ie;return N.setAttribute("position",new we(R,3)),N.setAttribute("normal",new we(L,3)),N.setAttribute("uv",new we(b,2)),M&&N.setAttribute("color",new we(M,3)),N.setIndex(P),N}return{zmin:n,zmax:s,sample:o,ring:a,surface:c,normal:l,widthAt:h,topAt:u,buildBody:d,buildStrip:p}}function Ml(i,t,e,n,s,r,o,a=3){const c=new Cr(i,t,e,Math.min(n,Math.min(i,t,e)*.48),a);return c.translate(s,r,o),c}function bi(i,t,e,n={}){const s=document.createElement("canvas");s.width=i,s.height=t;const r=s.getContext("2d");e(r,i,t);const o=new ua(s);return o.colorSpace=n.linear?On:We,o.anisotropy=8,n.repeat&&(o.wrapS=o.wrapT=xr,o.repeat.set(n.repeat[0],n.repeat[1])),o.needsUpdate=!0,o}function Pr(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function xo(i=7){const t=Pr(i);return bi(512,512,(e,n,s)=>{e.fillStyle="#181b20",e.fillRect(0,0,n,s);for(let r=0;r<26;r++){const o=t()*n,a=t()*s,c=40+t()*120,l=e.createRadialGradient(o,a,0,o,a,c),h=t()>.5;l.addColorStop(0,h?"rgba(120,130,145,0.085)":"rgba(0,0,0,0.22)"),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(o-c,a-c,c*2,c*2)}for(let r=0;r<12e3;r++){const o=t()*n,a=t()*s,c=t()*1.8+.4,l=35+Math.floor(t()*95);e.fillStyle=`rgba(${l},${l+4},${l+10},${.18+t()*.4})`,e.fillRect(o,a,c,c)}e.lineCap="round";for(let r=0;r<7;r++){let o=t()*n,a=t()*s;e.beginPath(),e.moveTo(o,a);for(let c=0;c<14;c++)o+=(t()-.5)*34,a+=t()*22,e.lineTo(o,a);e.strokeStyle="rgba(4,5,7,0.55)",e.lineWidth=1+t()*1.2,e.stroke()}for(let r=0;r<12;r++){const o=t()*n,a=e.createLinearGradient(o,0,o+22,0);a.addColorStop(0,"rgba(130,155,190,0)"),a.addColorStop(.5,"rgba(130,155,190,0.055)"),a.addColorStop(1,"rgba(130,155,190,0)"),e.fillStyle=a,e.fillRect(o,0,22,s)}},{repeat:[1,1]})}function wr(i=3){const t=Pr(i);return bi(512,512,(e,n,s)=>{e.fillStyle="#6a6e73",e.fillRect(0,0,n,s);for(let r=0;r<80;r++){const o=t()*n,a=t()*s,c=20+t()*90,l=e.createRadialGradient(o,a,0,o,a,c),h=t()>.45;l.addColorStop(0,h?"rgba(25,28,32,0.16)":"rgba(200,204,210,0.10)"),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(o-c,a-c,c*2,c*2)}for(let r=0;r<5e3;r++){const o=90+Math.floor(t()*110);e.fillStyle=`rgba(${o},${o},${o},${.08+t()*.15})`,e.fillRect(t()*n,t()*s,t()*2.2,t()*2.2)}e.strokeStyle="rgba(18,20,24,0.6)",e.lineWidth=3,e.strokeRect(1.5,1.5,n-3,s-3);for(let r=0;r<14;r++){const o=t()*n,a=t()*s*.4,c=40+t()*200,l=e.createLinearGradient(0,a,0,a+c);l.addColorStop(0,"rgba(20,22,26,0.3)"),l.addColorStop(1,"rgba(20,22,26,0)"),e.fillStyle=l,e.fillRect(o,a,2+t()*8,c)}},{repeat:[1,1]})}function br(i="#ffb400",t="#111318"){return bi(256,64,(e,n,s)=>{e.fillStyle=t,e.fillRect(0,0,n,s),e.fillStyle=i;const r=44;for(let o=-s;o<n+s;o+=r*2)e.beginPath(),e.moveTo(o,s),e.lineTo(o+r,s),e.lineTo(o+r+s,0),e.lineTo(o+s,0),e.closePath(),e.fill();e.fillStyle="rgba(0,0,0,0.18)";for(let o=0;o<16;o++)e.fillRect(Math.random()*n,0,2+Math.random()*10,s)},{repeat:[1,1]})}function $i({lines:i=[],bg:t="#0d1015",accent:e="#ff5a1f",border:n="#ffb400",width:s=512,height:r=256,pattern:o="hazard"}={}){const a=Pr(i.join("|").length*17+5);return bi(s,r,(c,l,h)=>{c.fillStyle=t,c.fillRect(0,0,l,h);for(let d=0;d<200;d++)c.fillStyle=`rgba(255,255,255,${a()*.035})`,c.fillRect(a()*l,a()*h,a()*60,1+a()*2);if(o==="hazard"){c.save(),c.fillStyle=e;for(let d=-h;d<l+h;d+=62)c.beginPath(),c.moveTo(d,18),c.lineTo(d+30,18),c.lineTo(d+30+18,0),c.lineTo(d+18,0),c.closePath(),c.fill();c.restore()}n&&(c.strokeStyle=n,c.lineWidth=5,c.strokeRect(10,10,l-20,h-20),c.strokeStyle="rgba(0,0,0,0.6)",c.lineWidth=2,c.strokeRect(18,18,l-36,h-36)),c.textAlign="center",c.textBaseline="middle";const u=i.length;i.forEach((d,p)=>{const g=d.size||Math.min(r*.42,s*.86/Math.max(4,d.text.length*.52));c.font=`${d.weight||800} ${g}px ${d.font||'"Barlow Condensed", "Arial Narrow", sans-serif'}`,d.italic?(c.save(),c.translate(l/2+(d.dx||0),d.y??h*(p+.5)/u),c.transform(1,0,-.12,1,0,0),c.fillStyle=d.color||"#f2efe8",c.fillText(d.text,0,0),c.restore()):(c.fillStyle=d.color||"#f2efe8",c.fillText(d.text,l/2+(d.dx||0),d.y??h*(p+.5)/u)),d.spacing})})}function Dg(i="CL-042",t="IMPACT LAB"){return bi(256,64,(e,n,s)=>{e.fillStyle="#e9e6dc",e.fillRect(0,0,n,s),e.strokeStyle="#1a1c20",e.lineWidth=6,e.strokeRect(3,3,n-6,s-6),e.fillStyle="#1b4fc4",e.fillRect(0,0,34,s),e.fillStyle="#f5c542",e.beginPath(),e.arc(17,s/2,8,0,Math.PI*2),e.fill(),e.fillStyle="#14161a",e.textAlign="center",e.textBaseline="middle",e.font='800 38px "Barlow Condensed", "Arial Narrow", sans-serif',e.fillText(i,n/2+14,s/2+2),e.font='700 10px "JetBrains Mono", monospace',e.fillStyle="#4b4f57",e.fillText(t,n-50,s-9)})}function Ug(i=8,t=4,e=.42,n="#ffd28a"){const s=Pr(i*31+t*7);return bi(256,128,(r,o,a)=>{r.fillStyle="#0b0e14",r.fillRect(0,0,o,a);const c=o/i,l=a/t;for(let h=0;h<t;h++)for(let u=0;u<i;u++){const d=s()<e;r.fillStyle=d?n:"#141a24",r.globalAlpha=d?.55+s()*.45:1,r.fillRect(u*c+c*.18,h*l+l*.2,c*.64,l*.55)}r.globalAlpha=1})}const Oe=(i,t,e)=>Math.max(t,Math.min(e,i)),gn=(i,t,e)=>i+(t-i)*e,xs=Math.PI*2;new D(0,1,0);function le(i,t,e,n=.04,s=3){return new Cr(i,t,e,s,Math.min(n,Math.min(i,t,e)*.48))}function Pe(i,t={}){return new Wt({color:i,roughness:.55,metalness:.25,...t})}function Ng(){const i=document.createElement("canvas");return i.width=256,i.height=256,i}class ga{constructor(t,e,n,s={}){this.def=t,this.scene=n,this.colorHex=e,this.opts=s,this.loft=Ig(t),this.group=new he,this.group.name="car-"+t.id,this.bodyPivot=new he,this.group.add(this.bodyPivot),this.loftOffset=0;const r=new Xt(e);this.paintColor=r,this.steelColor=new Xt().setRGB(.34,.32,.3),this.paintMat=new Ms({color:16777215,vertexColors:!0,metalness:.52,roughness:.27,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.35}),this.paintSolid=new Ms({color:r,metalness:.62,roughness:.25,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.4}),this.plasticDeformMat=new Wt({color:16777215,vertexColors:!0,roughness:.72,metalness:.06}),this.trimMat=Pe(1316377,{roughness:.62,metalness:.28}),this.rubberTrim=Pe(789776,{roughness:.82,metalness:.05}),this.glossBlack=new Ms({color:460811,metalness:.7,roughness:.1,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.5}),this.chromeMat=Pe(14278115,{roughness:.12,metalness:1,envMapIntensity:1.6}),this.darkMetal=Pe(1842981,{roughness:.34,metalness:.9}),this.rimMat=Pe(t.wheels.rim,{roughness:.22,metalness:.96,envMapIntensity:1.5}),this.rimDark=Pe(1316636,{roughness:.4,metalness:.85}),this.rubberMat=Pe(526603,{roughness:.88,metalness:0}),this.caliperMat=Pe(t.wheels.caliper,{roughness:.35,metalness:.45,emissive:t.wheels.caliper,emissiveIntensity:.12}),this.glassMat=new Ms({color:725273,metalness:.62,roughness:.04,transparent:!0,opacity:.62,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.8,depthWrite:!1,side:hn}),this.headMat=Pe(16777215,{emissive:16773330,emissiveIntensity:3.6,roughness:.18,metalness:.1}),this.tailMat=Pe(3998981,{emissive:16717848,emissiveIntensity:1.9,roughness:.25,metalness:.2}),this.amberMat=Pe(7027208,{emissive:16753434,emissiveIntensity:2}),this.interiorMat=Pe(1447965,{roughness:.86,metalness:.05}),this.interiorAccent=Pe(2895670,{roughness:.7,metalness:.22}),this.airbagMat=Pe(15328990,{roughness:.95,metalness:0}),this.deformables=[],this.glassPanes=[],this.parts={},this.pendingDebris=[],this.zones={front:0,rear:0,left:0,right:0,roof:0},this.damage=0,this.detachedCount=0,this.airbagsDeployed=!1,this.airbagT=0,this.spin=0,this.steerVisual=0,this.worldVelocity={x:0,z:0},this.pitch=0,this.roll=0,this.bounce=0,this.bodyBounceVel=0,this.events=[],this.lastDetachEvents=[],this._buildBody(),this._buildGlass(),this._buildWheels(),this._buildInterior(),this._buildDetails(),this._buildShadow(),this._buildAirbags()}_add(t,e=this.bodyPivot,n=!0){return t.castShadow=n,t.receiveShadow=!0,e.add(t),t}_addDeformable(t,e,n,s,r={}){const o=t.geometry,a=o.attributes.position,c=new Float32Array(a.array);if(!o.attributes.color){const u=new Float32Array(a.count*3);for(let d=0;d<a.count;d++)u[d*3]=n.r,u[d*3+1]=n.g,u[d*3+2]=n.b;o.setAttribute("color",new we(u,3))}const l=new Float32Array(o.attributes.color.array),h={mesh:t,kind:e,base:c,baseColors:l,targetColor:s,baseColor:n,opts:r,...r};return this.deformables.push(h),h}_buildBody(){const t=this.def,e=this.loft,n=this.paintColor,s=e.buildBody(68,n),r=new J(s,this.paintMat);this.bodyMesh=r,this._add(r),this._addDeformable(r,"body",n,this.steelColor,{weight:1});const[o,a]=t.hood,c=e.buildStrip({zA:o,zB:a,rA:4.06,rB:13.94,offset:.013,nz:28,nr:14,color:n}),l=new J(c,this.paintMat);if(this._add(l),this._addDeformable(l,"panel",n,this.steelColor,{weight:1.25,allowFold:!0}),t.stripe)for(const g of[-.17,.17]){e.buildStrip({zA:o+.04,zB:a-.05,rA:8.55+g*.35,rB:9.45+g*.35,offset:.024,nz:22,nr:2}).dispose();const m=this._makeTopStripe(o+.03,a-.06,g,.11);this._add(m,this.bodyPivot,!1)}if(t.twoTone){const[g,_]=t.glass.roof,m=e.buildStrip({zA:g-.02,zB:_+.02,rA:7.12,rB:10.88,offset:.011,nz:20,nr:8}),f=new J(m,this.glossBlack);this._add(f,this.bodyPivot,!1)}if(t.roofRails)for(const g of[-1,1]){const _=new J(le(.055,.055,2.05,.025,2),this.darkMetal);_.position.set(g*.57,1.9,-.72),this._add(_);for(const m of[-1.55,-.7,.18]){const f=new J(le(.07,.09,.14,.02,2),this.darkMetal);f.position.set(g*.57,1.855,m),this._add(f)}}for(const g of[-1,1]){const _=t.wheels.frontZ-t.wheels.rearZ-t.wheels.radius*2.4,m=(t.wheels.frontZ+t.wheels.rearZ)/2,f=new J(le(.075,.085,_,.025,2),t.cladding?this.rubberTrim:this.glossBlack);f.position.set(g*(t.halfW+.005),.235,m),this._add(f)}const h=t.glass.sideRear[0],u=t.glass.sideFront[1];for(const g of[-1,1]){const _=[];for(let w=0;w<=10;w++){const y=gn(h,u,w/10),v=e.surface(y,4.08);v.x+=g*.012,v.y+=.006,_.push(v)}const m=new nh(_),f=new J(new Ba(m,30,.011,5,!1),this.chromeMat);this._add(f,this.bodyPivot,!1)}const d=t.glass.bPillar[0],p=t.glass.bPillar[0]-.03;for(const g of[-1,1]){const _=[t.glass.sideFront[1]-.04,d+.01,t.glass.sideRear[0]+.06];for(const m of _){const f=e.sample(m).yBelt,w=new J(new oe(.008,f-.34,.012),this.rubberTrim);w.position.set(g*(e.widthAt(m)+.007),(f+.34)/2,m),this._add(w,this.bodyPivot,!1)}for(const m of[p,p-.92]){if(m<t.wheels.rearZ+t.wheels.radius*.8)continue;const f=e.sample(m).yBelt,w=new J(le(.022,.028,.16,.012,2),t.cladding?this.darkMetal:this.chromeMat);w.position.set(g*(e.widthAt(m)+.018),f-.085,m),this._add(w,this.bodyPivot,!1)}}for(const g of[-1,1])for(let _=0;_<3;_++){const m=t.wheels.frontZ-t.wheels.radius-.38-_*.065,f=new J(new oe(.016,.115,.028),this.glossBlack);f.position.set(g*(e.widthAt(m)+.012),e.sample(m).yBelt-.17,m),f.rotation.x=-.25,this._add(f,this.bodyPivot,!1)}}_makeTopStripe(t,e,n,s){const r=this.loft,o=24,a=2,c=[],l=[],h=[];for(let p=0;p<=o;p++){const g=gn(t,e,p/o);for(let _=0;_<=a;_++){const m=n+gn(-s,s,_/a),f=r.ring(r.sample(g));for(let E=7;E<10;E++){const R=f[E],L=f[E+1],b=Oe((m-R[0])/(L[0]-R[0]||1e-5),0,1);if(gn(R[1],L[1],b)>-1/0)break}const w=r.sample(g),y=Oe(Math.abs(m)/Math.max(.001,w.wr),0,1),v=w.yTop+w.crown*(1-Math.pow(y,1.6)*.55),A=Oe(g,t,e);c.push(m,v+.022,A),l.push(_/a,p/o)}}for(let p=0;p<o;p++)for(let g=0;g<a;g++){const _=p*(a+1)+g,m=_+1,f=_+a+1,w=f+1;h.push(_,f,m,m,f,w)}const u=new Ie;u.setAttribute("position",new ue(c,3)),u.setAttribute("uv",new ue(l,2)),u.setIndex(h),u.computeVertexNormals();const d=Pe(16052712,{roughness:.35,metalness:.25,side:hn});return new J(u,d)}_buildGlass(){const t=this.def,e=t.glass,n=this.loft,s=(o,a,c,l,h,u,d,p)=>{const g=n.buildStrip({zA:c,zB:l,rA:h,rB:u,offset:.016,nz:d,nr:p}),_=new J(g,this.glassMat);_.renderOrder=3,this.bodyPivot.add(_);const m=n.buildStrip({zA:c,zB:l,rA:h,rB:u,offset:.02,nz:d,nr:p}),f=Ng(),w=new ua(f);w.colorSpace=We;const y=new Mi({map:w,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.95,side:hn}),v=new J(m,y);v.renderOrder=5,v.visible=!1,this.bodyPivot.add(v);const A={name:o,side:a,mesh:_,crack:v,canvas:f,ctx:f.getContext("2d"),tex:w,impacts:[],shattered:!1,zA:c,zB:l,rA:h,rB:u};return this.glassPanes.push(A),A};for(const o of[-1,1]){const a=o>0?"R":"L";s("sideRear"+a,o,e.sideRear[0],e.sideRear[1],e.sideBottom,e.sideTop,14,6),s("sideFront"+a,o,e.sideFront[0],e.sideFront[1],e.sideBottom,e.sideTop,16,6)}s("windshield",0,e.windshield[0],e.windshield[1],7.08,10.92,20,10),s("rear",0,e.rear[0],e.rear[1],7.08,10.92,12,10);const r=t.mirror;for(const o of[-1,1]){const a=new he,c=r.z,l=o*(n.widthAt(c)+r.dx);a.position.set(l,r.y,c);const h=new J(le(.12,.035,.06,.015,2),this.trimMat);h.position.set(-o*.07,-.025,0),a.add(h);const u=new J(le(.19,.11,.2,.05,3),this.paintSolid);u.position.set(o*.02,.02,0),u.castShadow=!0,a.add(u);const d=new J(new Ce(.145,.075),Pe(10135736,{roughness:.08,metalness:.95}));d.position.set(o*.02,.02,-.101),d.rotation.y=Math.PI,a.add(d),this.bodyPivot.add(a);const p=o>0?"mirrorR":"mirrorL";this.parts[p]={object:a,label:p==="mirrorR"?"Right mirror":"Left mirror",event:p,side:o,attached:!0,radius:.35,kind:"mirror"}}}_buildWheels(){const t=this.def,e=t.wheels,n=e.radius,s=e.width;this.wheels=[];const r=(o,a,c,l)=>{const h=new he;h.position.set(o*e.trackX,n,a);const u=new he;h.add(u);const d=new Se(n,n,s,32,1);d.rotateZ(Math.PI/2);const p=new J(d,this.rubberMat);p.castShadow=!0,u.add(p);for(const G of[-1,1]){const k=new J(new un(n-.042,.04,8,32),this.rubberMat);k.rotation.y=Math.PI/2,k.position.x=G*s*.42,k.castShadow=!0,u.add(k)}const g=new Se(n*.66,n*.66,s*.84,28,1);g.rotateZ(Math.PI/2);const _=new J(g,this.rimDark);u.add(_);const m=new J(new un(n*.655,.022,8,32),this.rimMat);m.rotation.y=Math.PI/2,m.position.x=o*s*.435,u.add(m);const f=new Se(n*.5,n*.5,.035,24,1);f.rotateZ(Math.PI/2);const w=new J(f,Pe(9146521,{roughness:.42,metalness:.9}));w.position.x=o*s*.18,u.add(w);const y=new J(le(.07,.15,.11,.025,2),this.caliperMat);y.position.set(o*s*.22,n*.3,a>0?-.06:.06),u.add(y);const v=o*s*.4,A=new oe(.032,n*.58,.062),E=(e.style==="multi"||e.style==="split",10);for(let G=0;G<E;G++){const k=new J(A,this.rimMat),q=new he,$=G/E*xs,W=e.style!=="multi"&&G%2===1;q.rotation.x=$+0,k.position.set(v,n*.31,W?.028:-.022),k.rotation.x=W?-.16:.16,k.scale.set(1,W?.94:1,1),q.add(k),u.add(q)}const R=new Se(n*.2,n*.22,.06,20,1);R.rotateZ(Math.PI/2);const L=new J(R,this.rimMat);L.position.x=v+o*.015,u.add(L);const b=new J(new Se(n*.07,n*.07,.07,16),this.caliperMat);b.rotation.z=Math.PI/2,b.position.x=v+o*.055,u.add(b),h.traverse(G=>{G.isMesh&&(G.castShadow=!0,G.receiveShadow=!0)}),this.group.add(h);const M={group:h,spinner:u,key:c,side:o,z:a,isFront:l,attached:!0,baseX:o*e.trackX,baseY:n,baseZ:a};this.wheels.push(M),this.parts[c]={object:h,label:c,event:c,attached:!0,radius:n+.1,kind:"wheel",wheel:M};const P=new J(new un(n+.078,.036,8,26,Math.PI),t.cladding?this.rubberTrim:this.paintSolid);P.rotation.y=Math.PI/2,P.position.set(o*(e.trackX+s*.48),n,a),this._add(P);const z=new Se(n+.035,n+.035,s*.5,22,1);z.rotateZ(Math.PI/2);const N=new J(z,this.glossBlack);N.position.set(o*(e.trackX-s*.28),n,a),this._add(N,this.bodyPivot,!1),N.visible=!0,M.well=N};r(-1,e.frontZ,"wheelFL",!0),r(1,e.frontZ,"wheelFR",!0),r(-1,e.rearZ,"wheelRL",!1),r(1,e.rearZ,"wheelRR",!1)}_buildInterior(){const t=this.def,e=this.loft,n=this.interiorMat,s=this.interiorAccent;e.sample(-.25).yb+.34;for(const l of[-.38,.38]){const h=new J(le(.46,.16,.52,.06,3),n);h.position.set(l,e.sample(-.1).yb+.44,-.12),this._add(h,this.bodyPivot,!1);const u=new J(le(.46,.62,.15,.06,3),n);u.position.set(l,e.sample(-.32).yb+.67,-.36),u.rotation.x=-.16,this._add(u,this.bodyPivot,!1);const d=new J(le(.26,.2,.12,.05,2),s);d.position.set(l,e.sample(-.24).yBelt+.22,-.41),this._add(d,this.bodyPivot,!1);const p=new J(le(.48,.5,.14,.05,2),n);p.position.set(l,e.sample(-.25).yb+.62,-.98),p.rotation.x=-.22,this._add(p,this.bodyPivot,!1)}const r=new J(le(1.5,.16,.34,.05,2),n);r.position.set(0,e.sample(t.interior.dashZ).yBelt-.05,t.interior.dashZ+.05),this._add(r,this.bodyPivot,!1);const o=new J(le(.22,.26,.9,.04,2),s);o.position.set(0,e.sample(0).yb+.45,-.05),this._add(o,this.bodyPivot,!1);const a=new J(new un(.135,.026,8,22),n);a.position.set(t.interior.wheelX,e.sample(.3).yBelt+.02,.3),a.rotation.x=1.05,this._add(a,this.bodyPivot,!1);const c=new J(new Se(.035,.045,.32,10),s);c.position.set(t.interior.wheelX,e.sample(.3).yBelt-.03,.38),c.rotation.x=1,this._add(c,this.bodyPivot,!1)}_buildAirbags(){const t=this.def,e=this.loft;this.airbags=[];const n=e.sample(.3).yBelt,s=[{x:t.interior.wheelX,y:n+.04,z:.28,s:[.36,.3,.42]},{x:.36,y:n+.04,z:.38,s:[.44,.3,.44]}];t.id!=="kestrel"&&t.id!=="vanta"&&s.push({x:.38,y:n+.35,z:-.05,s:[.2,.46,.5]});for(const r of s){const o=new he;o.position.set(r.x,r.y,r.z);const a=new J(new Ar(1,18,14),this.airbagMat);a.scale.set(r.s[0],r.s[1],r.s[2]),a.castShadow=!1,o.add(a),o.scale.setScalar(.001),o.visible=!1,this.bodyPivot.add(o),this.airbags.push({group:o,target:r.s})}}_buildShadow(){const t=document.createElement("canvas");t.width=64,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(32,64,4,32,64,30);n.addColorStop(0,"rgba(0,0,0,0.85)"),n.addColorStop(.55,"rgba(0,0,0,0.5)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.translate(32,64),e.scale(.9,2.05),e.translate(-32,-64),e.fillStyle=n,e.beginPath(),e.arc(32,64,31,0,xs),e.fill(),e.restore();const s=new ua(t),r=new J(new Ce(3.4,6.4),new Mi({map:s,transparent:!0,depthWrite:!1,opacity:.8}));r.rotation.x=-Math.PI/2,r.position.y=.018,r.renderOrder=2,this.group.add(r)}_buildDetails(){const t=this.def,e=t.front,n=t.rear,s=this.paintColor,r=this.loft,o=(A,E=this.bodyPivot)=>this._add(A,E),a=(A,E,R,L=0)=>{const b=Dg("CL-0"+(t.id==="vanta"?"42":t.id==="terra"?"77":"19"),"IMPACT LAB"),M=new J(new Ce(.44,.11),new Wt({map:b,roughness:.5,metalness:.15}));return M.position.set(A,E,R),M.rotation.y=L,M},c=new J(Ml(e.bumperW,e.bumperH,e.bumperD,.085,0,e.bumperY,e.bumperZ,5),e.bumperTrim?this.plasticDeformMat:this.paintMat);this._add(c),this._addDeformable(c,"bumper",e.bumperTrim?new Xt(1711136):s,e.bumperTrim?new Xt().setRGB(.46,.45,.43):this.steelColor,{weight:1,key:"frontBumper"}),this.parts.frontBumper={object:c,label:"Front bumper",event:"bumperF",attached:!0,kind:"bumper",key:"frontBumper",radius:.9};const l=Pe(461068,{roughness:.5,metalness:.55}),h=new J(le(e.grilleW,e.grilleH,.06,.025,2),l);h.position.set(0,e.grilleY,e.grilleZ-.015),o(h,c);const u=t.id==="terra"?4:3;for(let A=0;A<u;A++){const E=new J(le(e.grilleW*.9,.018,.035,.008,1),t.id==="terra"?this.chromeMat:this.darkMetal);E.position.set(0,e.grilleY+gn(-e.grilleH*.3,e.grilleH*.3,A/(u-1)),e.grilleZ+.018),o(E,c),E.rotation.x=.12}if(t.id!=="terra")for(const A of[-1,1]){const E=new J(le(.28,e.grilleH*1.05,.06,.025,2),l);E.position.set(A*(e.grilleW*.5+.27),e.grilleY-.03,e.grilleZ-.005),E.rotation.y=A*.18,o(E,c);const R=new J(le(.23,.022,.03,.008,1),this.darkMetal);R.position.set(A*(e.grilleW*.5+.27),e.grilleY-.03,e.grilleZ+.032),R.rotation.y=A*.18,o(R,c)}else{const A=new J(le(1.15,.045,.2,.02,2),this.chromeMat);A.position.set(0,e.splitterY-.005,e.splitterZ-.01),o(A,c)}if(o(a(e.plateX,e.plateY,e.bumperZ+e.bumperD*.5+.012,0),c),t.id!=="terra"){const A=new J(le(e.splitterW,.042,.2,.018,2),this.glossBlack);A.position.set(0,e.splitterY,e.splitterZ),o(A)}const d=new J(new Se(.038,.038,.018,16),this.chromeMat);d.rotation.x=Math.PI/2,d.position.set(0,e.grilleY+e.grilleH*.5+.075,e.grilleZ+.04),o(d,c);for(const A of[-1,1]){const E=new he;E.position.set(A*e.lightX,e.lightY,e.lightZ),E.rotation.set(e.rotX,A*e.rotY,0);const R=new J(le(e.lightW+.05,e.lightH+.035,.11,.035,3),this.glossBlack);E.add(R);const L=new J(le(e.lightW*.84,e.lightH*.34,.035,.012,2),this.headMat);L.position.set(-A*.02,e.lightH*.16,.058),E.add(L);const b=new J(le(e.lightW*.32,e.lightH*.4,.035,.012,2),this.headMat);b.position.set(-A*e.lightW*.2,-e.lightH*.06,.058),E.add(b);const M=new J(le(.055,e.lightH*.8,.04,.012,2),this.amberMat);M.position.set(A*e.lightW*.43,0,.05),E.add(M),E.traverse(P=>{P.isMesh&&(P.castShadow=!1,P.receiveShadow=!1)}),o(E)}const p=new J(Ml(n.bumperW,n.bumperH,n.bumperD,.085,0,n.bumperY,n.bumperZ,5),n.bumperTrim?this.plasticDeformMat:this.paintMat);this._add(p),this._addDeformable(p,"bumper",n.bumperTrim?new Xt(1711136):s,n.bumperTrim?new Xt().setRGB(.46,.45,.43):this.steelColor,{weight:1,key:"rearBumper"}),this.parts.rearBumper={object:p,label:"Rear bumper",event:"bumperR",attached:!0,kind:"bumper",key:"rearBumper",radius:.9},o(a(0,n.plateY,n.bumperZ-n.bumperD*.5-.012,Math.PI),p);const g=new J(le(n.bumperW*.78,.075,.12,.025,2),this.glossBlack);g.position.set(0,n.diffuserY,n.diffuserZ),o(g);for(let A=-2;A<=2;A++){const E=new J(le(.022,.085,.16,.008,1),this.glossBlack);E.position.set(A*.2,n.diffuserY-.008,n.diffuserZ-.02),o(E)}const _=t.id==="vanta";for(const A of[-1,1])for(const E of _?[-.07,.07]:[0]){const R=A*n.exhaustX+A*E,L=new J(new Se(.047,.052,.2,16,1,!0),this.chromeMat);L.rotation.x=Math.PI/2,L.position.set(R,n.exhaustY,n.exhaustZ+.04),o(L);const b=new J(new Tr(.038,16),Pe(197380,{roughness:.9}));b.position.set(R,n.exhaustY,n.exhaustZ-.061),b.rotation.y=Math.PI,o(b)}const m=new J(le(n.lightW,n.lightH,.075,.028,3),this.tailMat);m.position.set(0,n.lightY,n.lightZ),o(m);for(const A of[-1,1]){const E=new J(le(.06,n.lightH*2.3,.07,.025,2),this.tailMat);E.position.set(A*(n.lightW*.5-.015),n.lightY+n.lightH*.55,n.lightZ+.02),o(E)}const f=new J(le(n.lightW*.96,.015,.085,.006,1),this.chromeMat);f.position.set(0,n.lightY-n.lightH*.55,n.lightZ-.006),o(f);const w=new he;w.position.set(0,n.spoilerY,n.spoilerZ);const y=t.id==="kestrel"?this.glossBlack:this.paintSolid,v=new J(le(n.spoilerW,t.id==="vanta"?.03:.05,n.spoilerD,.022,3),y);if(v.position.y=.055,v.rotation.x=t.id==="vanta"?.02:.1,w.add(v),t.id==="vanta")for(const A of[-1,1]){const E=new J(le(.035,.09,.13,.015,2),this.glossBlack);E.position.set(A*.52,.005,.02),w.add(E)}else v.position.z=-.04;w.traverse(A=>{A.isMesh&&(A.castShadow=!0,A.receiveShadow=!0)}),this.bodyPivot.add(w),this.parts.spoiler={object:w,label:t.id==="vanta"?"Rear wing":"Roof spoiler",event:"spoiler",attached:!0,kind:"spoiler",radius:.6};for(const A of[-.35,.18]){const E=new J(new oe(.5,.014,.02),this.rubberTrim);E.position.set(A,r.sample(t.glass.windshield[1]-.05).yTop+.035,t.glass.windshield[1]-.05),E.rotation.z=.12,o(E)}}applyImpact(t,e,n,s=1,r={}){const o=[];if(n<1.1||r.ignore)return o;const a=this.def,c=this.loft;this.group.updateMatrixWorld(!0);const l=this.bodyPivot.worldToLocal(t.clone()),h=this.bodyPivot.getWorldQuaternion(new Bn).invert(),u=e.clone().applyQuaternion(h).normalize();this.lastDetachEvents=[];let d;l.z>a.length*.29?d="front":l.z<-a.length*.29?d="rear":l.x>=0?d="right":d="left",Math.abs(l.x)<a.halfW*.48&&l.y>c.sample(l.z).yBelt+.2&&Math.abs(l.z)<a.length*.3&&(d="roof");const p=Oe((n-2)/21*Math.pow(s,.5),0,1.12),g=Math.min(1,p),_=Math.pow(n,1.42)*1.25*s*a.massFactor;this.zones[d]=Math.min(100,this.zones[d]+_),this._recalcDamage();const m=a.deformScale||1,f=(.62+.92*g)*m*Math.pow(Math.max(.55,s),.25),w=(.075+.6*g)*Math.pow(s,.55)*m,y=this.steelColor;for(const M of[...this.deformables]){const P=M.mesh.geometry,z=P.attributes.position,N=P.attributes.color,G=z.array,k=N.array,q=M.base,$=M.baseColors,W=M.weight||1,rt={minY:M.kind==="body"?.18:.06,minZ:M.kind==="body"?c.zmin+.14:-99,maxZ:M.kind==="body"?c.zmax-.03:99};for(let lt=0;lt<z.count;lt++){const _t=lt*3,Nt=q[_t],Yt=q[_t+1],qt=q[_t+2],te=Nt-l.x,tt=Yt-l.y,st=qt-l.z,At=(te*te+tt*tt+st*st)/(f*f);if(At>6.5)continue;const Lt=Math.exp(-2.15*At),Tt=w*Lt*W,jt=Math.sin(Nt*12.7+Yt*7.1+qt*5.9+lt*.37),ae=Math.sin(Nt*5.3-Yt*11.3+qt*8.1+lt*.91),I=Math.sin(Nt*8.9+Yt*4.7-qt*13.3+lt*.53);let nt=G[_t]-u.x*Tt+jt*Tt*.36,et=G[_t+1]-u.y*Tt+ae*Tt*.28,j=G[_t+2]-u.z*Tt+I*Tt*.36;M.kind==="body"?(Nt>.05?nt=Math.max(nt,.16):Nt<-.05&&(nt=Math.min(nt,-.16)),et=Math.max(et,rt.minY),j=Oe(j,rt.minZ,rt.maxZ),Nt>a.length*.2&&(j=Math.max(j,.35)),Nt<-a.length*.2&&(j=Math.min(j,-.35))):M.kind==="panel"?(et+=Tt*.35,j=Math.max(j,-a.length*.1)):et=Math.max(et,.05),G[_t]=nt,G[_t+1]=et,G[_t+2]=j;const Q=Oe(Lt*(.16+.98*g)*W,0,.94);if(Q>.015){const pt=1-Q*.24;k[_t]=gn($[_t],y.r,Q)*pt,k[_t+1]=gn($[_t+1],y.g,Q)*pt,k[_t+2]=gn($[_t+2],y.b,Q)*pt}}z.needsUpdate=!0,N.needsUpdate=!0,P.computeVertexNormals(),P.computeBoundingSphere(),P.computeBoundingBox()}const v=n*Math.sqrt(s),A=t;let E=!1;const R=(M,P,z)=>{const N=this._pane(M);N&&!N.shattered&&(this._crackPane(N,l,P,z,o,A),E=!0)};if(d==="front")R("windshield",g,v>14.5),g>.35&&(R("sideFrontL",g*.8,!1),R("sideFrontR",g*.8,!1));else if(d==="rear")R("rear",g,v>10.5),g>.35&&(R("sideRearL",g*.85,!1),R("sideRearR",g*.85,!1));else if(d==="left"||d==="right"){const M=d==="left"?"L":"R";R("sideFront"+M,g,v>8.2),R("sideRear"+M,g*.9,v>9.4),v>11.5&&R("windshield",g*.6,!1)}else if(d==="roof")for(const M of["windshield","rear","sideFrontL","sideFrontR","sideRearL","sideRearR"])R(M,g*.8,v>9);E&&o.push({type:"glass",label:"Glazing fractured"}),v>7&&d!=="rear"&&this._deployAirbags(o);const L=e.clone(),b=M=>{const P=this.parts[M];return!P||!P.attached?!1:this._detachByKey(M,L,n)?(o.push({type:P.event,label:P.label}),!0):!1};if(d==="front"&&n>9.5&&this.zones.front>52&&b("frontBumper"),d==="rear"&&n>9.5&&this.zones.rear>50&&b("rearBumper"),d==="rear"&&n>7&&this.zones.rear>30&&b("spoiler"),d==="front"&&n>9&&this.zones.front>40||(d==="left"||d==="right")&&n>8.5){let M=d==="right"?1:d==="left"?-1:l.x>=0?1:-1;b(M>0?"mirrorR":"mirrorL")}if(n>7){let M=null,P=1/0;for(const N of this.wheels){if(!N.attached)continue;const G=N.baseX-l.x,k=N.baseY-l.y,q=N.baseZ-l.z,$=Math.sqrt(G*G+k*k+q*q);$<P&&(P=$,M=N)}const z=a.wheels.radius/.345*1.16+g*.28;if(M&&P<z){const N=Oe(.18+g*1.08,0,.9);Math.random()<N&&b(M.key)}}return this.zones[d]=Math.min(100,this.zones[d]),this._recalcDamage(),this.bodyBounceVel-=Math.min(1.8,.35+g*1.3),o}_detachByKey(t,e,n){const s=this.parts[t];if(!s||!s.attached)return!1;this.group.updateMatrixWorld(!0);const r=s.object;this.scene&&this.scene.attach(r),s.attached=!1,s.wheel&&(s.wheel.attached=!1),s.kind==="bumper"&&(this.deformables=this.deformables.filter(l=>l.key!==t));const o=this.worldVelocity,a=()=>Math.random()-.5,c=s.kind;return this.pendingDebris.push({object:r,kind:c,vx:o.x*.72+e.x*n*.22+a()*2.2,vy:(c==="wheel"?2.4:c==="spoiler"?2:1.25)+n*.095+Math.random()*1.4,vz:o.z*.72+e.z*n*.22+a()*2.2,avx:a()*10,avy:a()*7,avz:a()*10,radius:s.radius||.45,age:0,bounces:0,bounced:!1}),this.detachedCount++,!0}_recalcDamage(){const t=Object.values(this.zones).map(e=>Math.min(100,Math.max(0,e))).sort((e,n)=>n-e);return this.damage=Math.round(Oe(t[0]*.78+t.slice(1).reduce((e,n)=>e+n,0)*.22,0,100)),this.paintMat.roughness=gn(.27,.62,Math.min(1,this.damage/90)),this.damage}_drawCracks(t){const e=t.ctx,n=256;e.clearRect(0,0,n,n),e.lineCap="round",e.lineJoin="round",t.impacts.forEach((s,r)=>{let o=Math.imul(Math.floor(s.u*977)+13,2654435761)^Math.imul(Math.floor(s.v*991)+7,40503)^r*7919;const a=()=>{o=o+1831565813|0;let d=Math.imul(o^o>>>15,1|o);return d=d+Math.imul(d^d>>>7,61|d)^d,((d^d>>>14)>>>0)/4294967296},c=s.u*n,l=(1-s.v)*n,h=9+Math.floor(s.strength*9),u=e.createRadialGradient(c,l,0,c,l,18+s.strength*20);u.addColorStop(0,"rgba(235,245,255,0.85)"),u.addColorStop(.35,"rgba(205,228,246,0.3)"),u.addColorStop(1,"rgba(205,228,246,0)"),e.fillStyle=u,e.beginPath(),e.arc(c,l,22+s.strength*24,0,xs),e.fill();for(const d of[0,1]){e.strokeStyle=d===0?"rgba(8,14,22,0.5)":`rgba(220,238,255,${.7+s.strength*.2})`;for(let p=0;p<h;p++){const g=p/h*xs+(a()-.5)*.38,_=(34+a()*85)*(.55+s.strength*.7),m=3+Math.floor(a()*3);let f=c,w=l,y=g;e.beginPath(),e.moveTo(f,w),e.lineWidth=d===0?4:2.1;for(let v=0;v<m;v++)y+=(a()-.5)*.55,f+=Math.cos(y)*_/m,w+=Math.sin(y)*_/m,e.lineTo(f,w);e.stroke()}for(let p=0;p<2+Math.floor(s.strength);p++){const g=14+p*(13+s.strength*10);e.beginPath();const _=11;for(let m=0;m<=_;m++){const f=m/_*xs,w=g*(.82+a()*.38),y=c+Math.cos(f)*w,v=l+Math.sin(f)*w;m===0?e.moveTo(y,v):e.lineTo(y,v)}e.closePath(),e.lineWidth=d===0?3:1.3+a()*.8,e.stroke()}}}),t.tex.needsUpdate=!0}_crackPane(t,e,n,s,r,o){if(!t||t.shattered)return;const a=Fg(t,e);if(t.impacts.push({u:a.u,v:a.v,strength:Oe(n,.25,1.2)}),s){t.shattered=!0,t.mesh.visible=!1,t.crack.visible=!1;const c=new D(Oe(e.x*.45,-this.def.halfW,this.def.halfW),Oe(e.y,.7,1.6),Oe(e.z,this.loft.zmin,this.loft.zmax)),l=this.group.localToWorld(c);r.push({type:"shatter",pane:t.name,position:l,side:t.side})}else this._drawCracks(t),t.crack.visible=!0}_deployAirbags(t){if(!this.airbagsDeployed){this.airbagsDeployed=!0,this.airbagT=.001;for(const e of this.airbags)e.group.visible=!0,e.group.scale.setScalar(.001);t.push({type:"airbag",label:"Airbags deployed"})}}_pane(t){return this.glassPanes.find(e=>e.name===t)}setPaint(t){const e=this.paintColor,n=new Xt(t),s=r=>Math.abs(r.r-e.r)<1e-4&&Math.abs(r.g-e.g)<1e-4&&Math.abs(r.b-e.b)<1e-4;for(const r of this.deformables){if(!s(r.baseColor))continue;r.baseColor=n;const o=r.mesh.geometry.attributes.color;if(o){for(let a=0;a<o.count;a++)r.baseColors[a*3]=n.r,r.baseColors[a*3+1]=n.g,r.baseColors[a*3+2]=n.b,o.array[a*3]=n.r,o.array[a*3+1]=n.g,o.array[a*3+2]=n.b;o.needsUpdate=!0}}this.paintColor=n,this.paintSolid.color.copy(n),this.colorHex=t}updateVisual(t,e={}){const n=this.def.wheels.radius,s=e.forwardSpeed||0;this.spin+=s/n*t;for(const o of this.wheels)o.spinner.rotation.x=this.spin,o.isFront&&o.attached&&(o.group.rotation.y=e.steerAngle||0);this.bodyBounceVel+=(-this.bounce*165-this.bodyBounceVel*13)*t,this.bounce+=this.bodyBounceVel*t,this.bounce=Oe(this.bounce,-.2,.16);const r=1-Math.exp(-9*t);if(this.pitch=gn(this.pitch,e.pitch||0,r),this.roll=gn(this.roll,e.roll||0,r),this.bodyPivot.rotation.x=this.pitch,this.bodyPivot.rotation.z=this.roll,this.bodyPivot.position.y=this.bounce,this.airbagsDeployed&&this.airbagT<1){this.airbagT=Math.min(1,this.airbagT+t*8.5);const o=this.airbagT,a=1+1.55*Math.pow(o-1,3)+.55*Math.pow(o-1,2);for(const c of this.airbags)c.group.scale.setScalar(Math.max(.001,a))}this.tailMat.emissiveIntensity=e.brake>.1?4.4:1.9}}function Fg(i,t){const e=Oe((t.z-i.zA)/(i.zB-i.zA),.08,.92);let n;return i.side!==0?n=Oe(.5+(t.y-.9)*.55,.2,.85):n=Oe(.5-t.x*.42,.12,.88),{u:e,v:n}}const Yi=Math.PI*2;function Mh(i=3,t=1.05){const e=new ch;e.moveTo(-.46,0),e.lineTo(.46,0),e.lineTo(.26,.26),e.lineTo(.15,.46),e.lineTo(.105,t),e.lineTo(-.105,t),e.lineTo(-.15,.46),e.lineTo(-.26,.26),e.closePath();const n=new za(e,{depth:i,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2,steps:1});return n.translate(0,0,-i/2),n.rotateY(Math.PI/2),n.computeVertexNormals(),n}function zg(){return bi(1024,1024,(i,t,e)=>{i.clearRect(0,0,t,e);const n=t/2,s=e/2;i.strokeStyle="rgba(230,230,225,0.55)",i.lineWidth=4;for(const r of[430,360,205])i.beginPath(),i.arc(n,s,r,0,Yi),i.stroke();i.strokeStyle="rgba(255,90,31,0.9)",i.lineWidth=10;for(let r=0;r<6;r++){const o=r*Yi/6+.09,a=o+Yi/6-.18;i.beginPath(),i.arc(n,s,472,o,a),i.stroke()}i.strokeStyle="rgba(235,235,230,0.45)",i.lineWidth=3;for(let r=0;r<48;r++){const o=r*Yi/48,a=r%4===0?405:420;i.beginPath(),i.moveTo(n+Math.cos(o)*405,s+Math.sin(o)*405),i.lineTo(n+Math.cos(o)*a,s+Math.sin(o)*a),i.stroke()}i.setLineDash([10,16]),i.strokeStyle="rgba(235,235,230,0.28)",i.lineWidth=3,i.beginPath(),i.moveTo(n,s-500),i.lineTo(n,s+500),i.stroke(),i.beginPath(),i.moveTo(n-500,s),i.lineTo(n+500,s),i.stroke(),i.setLineDash([]),i.font='800 40px "Barlow Condensed", "Arial Narrow", sans-serif',i.fillStyle="rgba(255,110,45,0.95)",i.textAlign="center",i.textBaseline="middle",i.fillText("IMPACT ZONE 04",n,s+288),i.font='700 22px "JetBrains Mono", monospace',i.fillStyle="rgba(235,235,232,0.65)",i.fillText("CRASH LAB // KEEP CLEAR",n,s-288)})}function Og(i,t){const e={group:new he,obstaclesForBounds:[]};e.group.name="environment",i.add(e.group);const n=e.group;i.fog=new La(2236204,.0062);const s=new Rn({side:ke,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      varying vec3 vDir; uniform float uTime;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p=p*2.03+vec2(17.3,9.1); a*=0.5; } return v; }
      void main(){
        vec3 d = normalize(vDir); float h = d.y;
        vec3 zen = vec3(0.016,0.028,0.085);
        vec3 mid = vec3(0.17,0.09,0.20);
        vec3 hor = vec3(0.92,0.34,0.15);
        vec3 col = mix(hor, mid, smoothstep(-0.02, 0.22, h));
        col = mix(col, zen, smoothstep(0.12, 0.68, h));
        vec3 sd = normalize(vec3(-0.62, 0.025, -0.78));
        float s = max(dot(d, sd), 0.0);
        vec3 sunCol = vec3(1.0, 0.55, 0.24);
        col += sunCol * (pow(s, 260.0)*4.5 + pow(s, 22.0)*0.7 + pow(s, 4.0)*0.16);
        vec2 uv = d.xz / (abs(d.y) + 0.22);
        float n = fbm(uv * 1.35 + vec2(2.1 + uTime*0.004, 0.7));
        float n2 = fbm(uv * 3.1 + vec2(-1.2, 4.4));
        float cloud = smoothstep(0.46, 0.72, n * 0.72 + n2 * 0.28) * smoothstep(0.0, 0.28, h) * (1.0 - smoothstep(0.55, 0.9, h));
        vec3 cloudCol = mix(vec3(0.12,0.10,0.19), vec3(0.98,0.50,0.32), exp(-h*4.2));
        col = mix(col, cloudCol, cloud * 0.62);
        col += hor * 0.18 * exp(-abs(h) * 11.0);
        gl_FragColor = vec4(col, 1.0);
      }`}),r=new J(new Ar(420,32,20),s);r.frustumCulled=!1,n.add(r),e.skyMat=s,e.hemi=new Vd(9676504,4074020,1.05),i.add(e.hemi),e.key=new Yc(16765604,2.9),e.key.position.set(-16,24,24),e.key.target.position.set(0,0,2),e.key.castShadow=!0;const o=2048;e.key.shadow.mapSize.set(o,o),e.key.shadow.camera.left=-26,e.key.shadow.camera.right=26,e.key.shadow.camera.top=30,e.key.shadow.camera.bottom=-24,e.key.shadow.camera.near=2,e.key.shadow.camera.far=80,e.key.shadow.bias=-4e-4,e.key.shadow.normalBias=.035,i.add(e.key),i.add(e.key.target),e.rim=new Yc(7310591,1.05),e.rim.position.set(18,11,-22),i.add(e.rim),e.arenaLights=[];for(const[S,x,U,H,K]of[[-11,9.5,-4,150,16757370],[11,9.5,20,150,16760714],[-10,9.5,36,110,16757370],[10,9.5,-12,110,16757370]]){const X=new Zn(K,H,46,2);X.position.set(S,x,U),n.add(X),e.arenaLights.push(X)}const a=xo(11);a.repeat.set(34,34);const c=new J(new Ce(340,340),new Wt({map:a,color:9409179,roughness:.62,metalness:.32,envMapIntensity:.35}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,c.position.y=0,n.add(c);const l=xo(5);l.repeat.set(2.6,24);const h=new Wt({map:l,color:13948120,roughness:.5,metalness:.36,envMapIntensity:.55}),u=new J(new Ce(11.2,100),h);u.rotation.x=-Math.PI/2,u.position.set(0,.02,27),u.receiveShadow=!0,n.add(u);const d=xo(9);d.repeat.set(11,2.6);const p=new J(new Ce(52,11.2),new Wt({map:d,color:13684948,roughness:.5,metalness:.36,envMapIntensity:.55}));p.rotation.x=-Math.PI/2,p.position.set(0,.024,0),p.receiveShadow=!0,n.add(p);const g=new Wt({color:14211282,roughness:.62,metalness:.05}),_=new Wt({color:16747546,roughness:.6,metalness:.05,emissive:16738832,emissiveIntensity:.08}),m=(S,x,U,H,K=g,X=.032)=>{const gt=new J(new Ce(S,x),K);return gt.rotation.x=-Math.PI/2,gt.position.set(U,X,H),gt.receiveShadow=!0,n.add(gt),gt};for(const S of[-4.95,4.95])m(.16,66,S,40.5),m(.16,18,S,-15);for(let S=8;S<74;S+=7)m(.13,3,0,S);for(let S=-21;S<-6;S+=7)m(.13,3,0,S);for(const S of[-4.95,4.95])m(18.5,.16,-15.8,S),m(18.5,.16,15.8,S);for(let S=-23;S<-6.2;S+=7){const x=m(.13,3,S,0);x.rotation.z=Math.PI/2}for(let S=8;S<24;S+=7){const x=m(.13,3,S,0);x.rotation.z=Math.PI/2}for(const S of[14,28,42])m(9.8,.22,0,S,_,.034);for(const S of[14,28,42])m(1,.5,-4.3,S+.7,g,.034),m(1,.5,4.3,S+.7,g,.034);for(const S of[-1,1]){const x=m(.34,3.6,S*.55,34,_,.034);x.rotation.z=S*.42}m(.34,2.2,0,31.5,_,.034);const f=new J(new Ce(13,13),new Mi({map:zg(),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.85}));f.rotation.x=-Math.PI/2,f.position.set(0,.036,0),f.renderOrder=1,n.add(f);const w=wr(4);w.repeat.set(10,1.1);const y=new Wt({map:w,color:9409177,roughness:.82,metalness:.04}),v=3.1,A=(S,x,U,H,K=1)=>{const X=y.clone(),gt=w.clone();gt.needsUpdate=!0,gt.repeat.set(K,1.1),X.map=gt;const ct=new J(new oe(S,v,x),X);return ct.position.set(U,v/2,H),ct.castShadow=!0,ct.receiveShadow=!0,n.add(ct),ct};A(.7,106,-26,27,11),A(.7,106,26,27,11),A(52.7,.7,0,-26,11),A(52.7,.7,0,80,11);const E=br("#ff9a1f","#15171b");E.repeat.set(22,1);const R=new Wt({map:E,roughness:.6,metalness:.1});for(const S of[-1,1]){const x=new J(new Ce(104,.28),R);x.position.set(S*25.6,2.72,27),x.rotation.y=S*-Math.PI/2,n.add(x)}const L=new Wt({color:2764083,roughness:.5,metalness:.5});for(const S of[-1,1]){const x=new J(new oe(.85,.12,106.2),L);x.position.set(S*26,v+.06,27),n.add(x)}const b=$i({width:1024,height:256,bg:"#12151b",accent:"#ff5a1f",border:null,lines:[{text:"CRASH LAB",size:150,y:108,color:"#f0ede6",italic:!0},{text:"IMPACT RESEARCH FACILITY  //  BAY 04",size:38,y:212,color:"#ff7a36",font:'"JetBrains Mono", monospace',weight:700}]}),M=new Wt({map:b,roughness:.55,metalness:.2,emissive:16777215,emissiveMap:b,emissiveIntensity:.18});for(const S of[-1,1]){const x=new J(new Ce(14.5,3.6),M);x.position.set(S*25.6,1.65,24),x.rotation.y=S*-Math.PI/2,n.add(x)}const P=$i({width:1024,height:300,bg:"#13161c",accent:"#ff5a1f",border:"#ff9a1f",lines:[{text:"DANGER",size:72,y:60,color:"#ffb21a"},{text:"TEST IN PROGRESS",size:118,y:160,color:"#f2efe8"},{text:"HIGH SPEED IMPACT AREA  //  AUTHORISED PERSONNEL ONLY",size:30,y:262,color:"#9aa0a8",font:'"JetBrains Mono", monospace',weight:700}]}),z=new J(new Ce(9.5,2.8),new Wt({map:P,roughness:.6,metalness:.15,emissive:16777215,emissiveMap:P,emissiveIntensity:.15}));z.position.set(0,1.6,-25.62),n.add(z);const N=new he;N.position.set(0,0,-9.5);const G=new Wt({color:1974826,roughness:.42,metalness:.78});for(const S of[-1,1]){const x=new J(new oe(.42,7.2,.42),G);x.position.set(S*7.2,3.6,0),x.castShadow=!0,N.add(x);const U=new J(new oe(1,.35,1),G);U.position.set(S*7.2,.18,0),N.add(U);for(let H=0;H<4;H++){const K=new J(new oe(.1,1.8,.1),G);K.position.set(S*7.2,.7+H*.45,0),K.rotation.z=S*(H%2?.6:-.6),N.add(K)}}const k=new J(new oe(15.2,.42,.42),G);k.position.set(0,7.05,0),N.add(k);const q=new J(new oe(15.2,.16,.3),G);q.position.set(0,6.1,0),N.add(q);const $=$i({width:1024,height:220,bg:"#0c0f15",accent:"#ff5a1f",border:"#ff8a2a",pattern:"hazard",lines:[{text:"CRASH LAB",size:150,y:108,color:"#f3f0e9",italic:!0},{text:"04",size:200,y:102,dx:380,color:"#ff5a1f"}]}),W=new J(new Ce(9.6,2.05),new Wt({map:$,roughness:.45,metalness:.25,emissive:16777215,emissiveMap:$,emissiveIntensity:.55}));W.position.set(0,5.55,.24),N.add(W);const rt=new Wt({color:16773850,emissive:16766880,emissiveIntensity:4.5});for(const S of[-4.7,0,4.7]){const x=new J(new oe(.55,.16,.22),rt);x.position.set(S,6.65,.38),N.add(x);const U=new Zn(16762250,25,14,2);U.position.set(S,6.4,1),N.add(U)}n.add(N),e.gantry=N;const lt=[[-14,-15],[14,-15],[-14,16],[14,34],[-14,56],[14,66],[-15,78],[15,78]],_t=new Wt({color:16774370,emissive:16769208,emissiveIntensity:4.2}),Nt=new Wt({color:1579809,roughness:.5,metalness:.7});for(const[S,x]of lt){const U=new he;U.position.set(S,0,x);const H=new J(new Se(.1,.15,11.5,8),Nt);H.position.y=5.75,H.castShadow=!0,U.add(H);const K=new J(new oe(2.3,.14,.16),Nt);K.position.y=11.3,U.add(K),U.rotation.y=Math.atan2(-S,10-x)*.35;for(const X of[-.78,0,.78]){const gt=new J(new oe(.62,.46,.22),Nt);gt.position.set(X,11.62,.08),gt.rotation.x=.5,U.add(gt);const ct=new J(new oe(.52,.36,.04),_t);ct.position.set(X,11.62,.21),ct.rotation.x=.5,U.add(ct)}n.add(U)}const Yt=new un(.52,.21,10,22),qt=new Wt({color:723982,roughness:.9,metalness:.02}),te=(S,x,U=4,H=0)=>{const K=new he;K.position.set(S,H,x);for(let X=0;X<U;X++){const gt=new J(Yt,qt);gt.rotation.x=Math.PI/2,gt.position.set((Math.random()-.5)*.08,.22+X*.4,(Math.random()-.5)*.08),gt.rotation.z=Math.random()*2,gt.castShadow=!0,gt.receiveShadow=!0,K.add(gt)}return n.add(K),K};for(const[S,x,U]of[[-9.5,8,4],[-10.6,9.2,3],[9.6,12,4],[10.8,13.2,2],[-10.5,30,4],[10.4,44,3],[-11,52,4],[11.5,60,3],[-9.8,-7,3],[10,-4,4]])te(S,x,U);const tt=[new Wt({color:1789066,roughness:.45,metalness:.5}),new Wt({color:16738844,roughness:.5,metalness:.3})],st=(S,x,U=0)=>{const H=new he;H.position.set(S,.52,x);const K=new J(new Se(.33,.33,1.04,18),tt[U]);K.castShadow=!0,K.receiveShadow=!0,H.add(K);for(const X of[-.34,.34]){const gt=new J(new un(.335,.022,6,20),L);gt.rotation.x=Math.PI/2,gt.position.y=X,H.add(gt)}return n.add(H),H};for(const[S,x,U]of[[-11.8,14,0],[-11.2,14.7,0],[-11.5,15.6,1],[11.2,24,1],[11.9,24.8,0],[12.2,56,0],[-12.3,60,1],[-12,61,0],[8.8,-8,0]])st(S,x,U);const At=new Wt({color:16734748,roughness:.55,metalness:.05}),Lt=new Wt({color:15855593,roughness:.5}),Tt=(S,x)=>{const U=new he;U.position.set(S,0,x);const H=new J(new oe(.42,.05,.42),qt);H.position.y=.025,U.add(H);const K=new J(new Da(.17,.58,16),At);K.position.y=.34,K.castShadow=!0,U.add(K);const X=new J(new Se(.085,.12,.1,16),Lt);return X.position.y=.38,U.add(X),n.add(U),U};for(const[S,x]of[[-5.7,40],[5.7,40],[-5.7,32],[5.7,32],[-5.7,24],[5.7,24],[-5.7,16],[5.7,16],[-5.7,8],[5.7,8],[-5.7,-7],[5.7,-7]])Tt(S,x);const jt=Mh(3.6,1),ae=new Wt({map:wr(12),color:10922156,roughness:.82,metalness:.03}),I=new Wt({map:br("#ff9a1f","#191b20"),roughness:.55,metalness:.1});for(const[S,x,U]of[[-9.3,22,0],[9.3,28,0],[-9.3,44,0],[9.3,50,0],[-9.5,-2,.3],[9.4,2,-.2],[-20,8,Math.PI/2],[20,-8,Math.PI/2],[-20,38,Math.PI/2],[20,40,Math.PI/2]]){const H=new he;H.position.set(S,0,x),H.rotation.y=U;const K=new J(jt,ae);K.castShadow=!0,K.receiveShadow=!0,H.add(K);const X=new J(new oe(2.4,.16,.02),I);X.position.set(0,.84,.112),H.add(X),n.add(H)}const nt=[],et=["#b7c7e8","#ffd08a","#ffb45c","#8fb4ff"];for(let S=0;S<4;S++){const x=Ug(10,5,S===0?.28:.4,et[S]);x.repeat.set(2,2),nt.push(new Wt({color:2106413,map:x,emissive:16777215,emissiveMap:x,emissiveIntensity:.52,roughness:.82,metalness:.1}))}const j=[[-42,-34,16,26,14,2],[-46,-12,14,18,18,0],[-44,16,18,32,16,1],[-48,48,16,20,20,3],[-42,72,12,15,12,0],[44,-30,16,22,16,0],[46,-6,14,30,14,3],[44,20,18,18,18,2],[48,50,16,24,16,1],[42,74,14,14,14,0],[-6,-50,22,30,14,0],[22,-52,18,20,14,3],[-28,-50,16,16,14,2]];for(const[S,x,U,H,K,X]of j){const gt=new J(new oe(U,H,K),nt[X]);gt.position.set(S,H/2,x),n.add(gt)}const Q=new Mi({color:2761267});for(let S=0;S<16;S++){const x=S/16*Yi+.15,U=150,H=new J(new oe(16+S%3*8,22+S%5*14,16),Q);H.position.set(Math.cos(x)*U,10+S%4*6,Math.sin(x)*U),n.add(H)}e.showroom=new he,n.add(e.showroom);const pt=new J(new Se(3.85,4.05,.16,72),new Wt({color:1382430,roughness:.22,metalness:.88,envMapIntensity:1.1}));pt.position.y=.08,pt.receiveShadow=!0,e.showroom.add(pt);const ot=new J(new Se(3.45,3.45,.025,72),new Wt({color:1908775,roughness:.36,metalness:.72,envMapIntensity:1}));ot.position.y=.172,ot.receiveShadow=!0,e.showroom.add(ot);const xt=new Wt({color:16734751,emissive:16731410,emissiveIntensity:5,roughness:.3}),Vt=new J(new un(3.92,.028,8,96),xt);Vt.rotation.x=Math.PI/2,Vt.position.y=.165,e.showroom.add(Vt);const Bt=new J(new un(3.2,.015,8,96),new Wt({color:12107206,metalness:1,roughness:.15,envMapIntensity:1.2}));Bt.rotation.x=Math.PI/2,Bt.position.y=.189,e.showroom.add(Bt);for(let S=0;S<36;S++){const x=S*Yi/36,U=new J(new oe(S%3===0?.16:.07,.01,.025),xt);U.position.set(Math.cos(x)*3.63,.192,Math.sin(x)*3.63),U.rotation.y=-x,e.showroom.add(U)}return e.showSpot=new Zn(16766896,90,22,2),e.showSpot.position.set(1.5,5.2,4.5),e.showroom.add(e.showSpot),e.showRim=new Zn(16738858,55,14,2),e.showRim.position.set(-3.6,2.2,-3.2),e.showroom.add(e.showRim),e.showFill=new Zn(8297983,38,16,2),e.showFill.position.set(-4.2,3,4.2),e.showroom.add(e.showFill),e.setShowroom=S=>{e.showroom.visible=S},e}const Va=[{id:"barrier",no:"01",name:"Frontal Barrier",tag:"64 km/h",sub:"100% overlap · rigid concrete",desc:"A head-on date with a 7.8 m concrete wall. Maximum crumple, maximum data.",speedLabel:"64",icon:"barrier"},{id:"tbone",no:"02",name:"T-Bone",tag:"55 km/h",sub:"Side impact · crossing traffic",desc:"Blow through the junction and take a 35 km/h strike straight in the doors.",speedLabel:"55",icon:"tbone"},{id:"pole",no:"03",name:"Pole Strike",tag:"67 km/h",sub:"40% offset · rigid steel",desc:"A narrow hit concentrates the force. The pole does not negotiate.",speedLabel:"67",icon:"pole"},{id:"free",no:"04",name:"Free Roam",tag:"Sandbox",sub:"Unlimited chaos · your line",desc:"Take the wheel. Smash parked cars, flatten barrels, hunt for the biggest hit.",speedLabel:"∞",icon:"free"}],vo=new Map;function Bg(i,t=1.02){const e=i+":"+t;return vo.has(e)||vo.set(e,Mh(i,t)),vo.get(e)}function kg(i,t,e=10132898){const n=new he,s=new Wt({map:wr(4+Math.floor(i*3)),color:e,roughness:.82,metalness:.03}),r=new J(Bg(i,t),s);r.castShadow=!0,r.receiveShadow=!0,n.add(r);const o=new Wt({map:br("#ff9a1f","#15171b"),roughness:.55,metalness:.12});for(const a of[1,-1]){const c=new J(new Ce(i*.86,.2),o);c.position.set(0,t*.82,a*.125),c.rotation.y=a>0?0:Math.PI,n.add(c)}return n}function ln(i,t,{x:e,z:n,rot:s=0,length:r=3.4,h:o=1.02,id:a,matFactor:c=1.14,material:l="concrete"}){const h=kg(r,o);h.position.set(e,0,n),h.rotation.y=s,i.add(h);const u={id:a||"barrier"+t.length,kind:"box",x:e,z:n,hx:r/2,hz:.48,rot:s,material:l,matFactor:c,mass:1/0,mesh:h,alive:!0};return t.push(u),u}function fi(i,t,e,n,{w:s=1.5,h:r=.9,y:o=2.2,rotY:a=0,accent:c="#ff5a1f"}={}){const l=new he;l.position.set(t,0,e),l.rotation.y=a;const h=new Wt({color:2303533,roughness:.5,metalness:.7});for(const p of[-s*.34,s*.34]){const g=new J(new oe(.07,o+.2,.07),h);g.position.set(p,(o+.2)/2,0),g.castShadow=!0,l.add(g)}const u=$i({width:512,height:300,bg:"#0e1117",border:c,accent:c,lines:n.map((p,g)=>typeof p=="string"?{text:p,y:90+g*100,size:g===0?110:46,color:g===0?"#f2efe8":"#ff8a3d"}:p)}),d=new J(new oe(s,r,.06),[h,h,h,h,new Wt({map:u,roughness:.5,metalness:.2,emissive:16777215,emissiveMap:u,emissiveIntensity:.25}),h]);return d.position.y=o,d.castShadow=!0,l.add(d),i.add(l),l}function yl(i,t,e,n,s="x",r=1){const o=new he;o.position.set(e,0,n);const a=new Wt({color:1777188,roughness:.5,metalness:.6}),c=new J(new Se(.11,.14,5.2,10),a);c.position.y=2.6,c.castShadow=!0,o.add(c);const l=new J(new oe(s==="x"?3:.12,.12,s==="x"?.12:3),a);l.position.set(s==="x"?r*1.5:0,5,s==="x"?0:r*1.5),o.add(l);const h=new J(new oe(.34,.95,.34),a);h.position.set(s==="x"?r*2.85:-.05,4.55,s==="x"?-.05:r*2.85),o.add(h),[16722458,16756736,2883434].forEach((d,p)=>{const g=p===0,_=new J(new Tr(.09,16),new Wt({color:g?d:1710618,emissive:d,emissiveIntensity:g?4:.05}));_.position.set(h.position.x,4.85-p*.29,h.position.z+(s==="x"?.175:0)+(s==="x"?0:.175)),s!=="x"&&(_.rotation.y=r>0?0:Math.PI),o.add(_)}),i.add(o),t.push({id:"signal"+t.length,kind:"circle",x:e,z:n,r:.24,material:"steel",matFactor:1,mass:1/0,alive:!0,mesh:o})}function Sl(i,t){fi(i,6.6,t,[{text:"50",y:100,size:150,color:"#f2efe8"},{text:"METRES",y:224,size:40,color:"#ff8a3d"}],{w:1.15,h:.95,y:2,accent:"#3a3e46"}),fi(i,6.6,t-16,[{text:"25",y:100,size:150,color:"#f2efe8"},{text:"METRES",y:224,size:40,color:"#ff8a3d"}],{w:1.15,h:.95,y:2,accent:"#3a3e46"})}function Fn(i,t,e,n){const s=new he;s.position.set(e,0,n);const r=new Wt({color:13051676,roughness:.42,metalness:.45,emissive:7014916,emissiveIntensity:.35}),o=new J(new Se(.34,.34,1.06,20),r);o.position.y=.54,o.castShadow=!0,o.receiveShadow=!0,s.add(o);const a=new Wt({color:1382171,roughness:.5,metalness:.5});for(const h of[.18,.9]){const u=new J(new un(.345,.026,6,22),a);u.rotation.x=Math.PI/2,u.position.y=h,s.add(u)}const c=$i({width:256,height:256,bg:"#f2b100",border:"#15171b",accent:"#15171b",pattern:"none",lines:[{text:"!",y:100,size:150,color:"#15171b"},{text:"FLAMMABLE",y:208,size:38,color:"#15171b"}]});for(const h of[0,Math.PI/2,Math.PI,-Math.PI/2]){const u=new J(new Ce(.34,.34),new Wt({map:c,roughness:.5}));u.position.set(Math.sin(h)*.346,.6,Math.cos(h)*.346),u.rotation.y=h,s.add(u)}i.add(s);const l={id:"boom"+t.length,kind:"circle",x:e,z:n,r:.4,material:"explosive",matFactor:1,mass:1/0,alive:!0,explosive:!0,mesh:s};return t.push(l),l}function Vi(i,t,e,n,s=3){const r=new he;r.position.set(e,0,n);const o=new Wt({color:723982,roughness:.9}),a=new un(.5,.21,10,22);for(let c=0;c<s;c++){const l=new J(a,o);l.rotation.x=Math.PI/2,l.rotation.z=c*.7,l.position.set(c%2*.06-.03,.22+c*.4,c%2*-.05),l.castShadow=!0,r.add(l)}i.add(r),t.push({id:"tires"+t.length,kind:"circle",x:e,z:n,r:.66,material:"soft",matFactor:.38,mass:1/0,alive:!0,mesh:r})}function Hg(i){[{x:-25.6,z:27,hx:.5,hz:53},{x:25.6,z:27,hx:.5,hz:53},{x:0,z:-25.6,hx:26,hz:.5},{x:0,z:79.6,hx:26,hz:.5}].forEach((e,n)=>i.push({id:"bound"+n,kind:"box",...e,rot:0,material:"concrete",matFactor:1.1,mass:1/0,alive:!0}))}function Vg(i,t){const e=new he;e.name="scenario-"+t,i.add(e);const n=[],s={id:t,group:e,obstacles:n,targets:[],spawn:{x:0,z:44,yaw:Math.PI},auto:!0,targetSpeed:17.8,accelMul:1,cineCam:new D(7.6,2.7,-3.6),cineLook:new D(0,.9,3.2),distance:0,hint:"",impactSign:"FRONTAL IMPACT"};if(t==="barrier")ln(e,n,{x:0,z:-.49,length:7.8,h:1.06,id:"mainBarrier",matFactor:1.16}),ln(e,n,{x:-7.4,z:-.7,length:4.8,h:1.02,id:"leftWing",matFactor:1.12}),ln(e,n,{x:7.4,z:-.7,length:4.8,h:1.02,id:"rightWing",matFactor:1.12}),fi(e,0,-1.55,[{text:"IMPACT ZONE 01",y:90,size:96,color:"#f2efe8"},{text:"RIGID CONCRETE BARRIER  //  64 KM/H",y:198,size:38,color:"#ff8a3d"}],{w:5.4,h:1.55,y:2.25,accent:"#ff5a1f"}),Sl(e,44),s.spawn={x:0,z:46.5,yaw:Math.PI},s.targetSpeed=17.8,s.accelMul=1.02,s.distance=46.4,s.cineCam.set(7.6,2.7,-3.7),s.cineLook.set(0,.95,3.1),s.hint="AUTO THROTTLE · A / D STEER TO OFFSET THE HIT",s.impactSign="FRONTAL IMPACT";else if(t==="tbone")Vi(e,n,-7.6,7.5,3),Vi(e,n,7.6,-7.5,3),ln(e,n,{x:-8.4,z:6.4,length:3,rot:.78,h:1,matFactor:1.12}),ln(e,n,{x:8.4,z:-6.4,length:3,rot:.78,h:1,matFactor:1.12}),yl(e,n,-6.6,5.9,"z",1),yl(e,n,6.6,-5.9,"z",-1),fi(e,6.8,27,[{text:"CROSS TRAFFIC",y:88,size:82,color:"#f2efe8"},{text:"35 KM/H TARGET  //  T-BONE",y:195,size:38,color:"#ff8a3d"}],{w:3.1,h:1.25,y:2.25,accent:"#ffb400"}),Sl(e,50),s.spawn={x:0,z:27.5,yaw:Math.PI},s.targetSpeed=15.3,s.accelMul=1.06,s.distance=25.3,s.cineCam.set(8.9,3.2,9.8),s.cineLook.set(-.2,.85,1.7),s.hint="AUTO THROTTLE · A / D STEER · WATCH THE CROSSING CAR",s.impactSign="T-BONE COLLISION",s.targets.push({defId:"kestrel",color:"#dde4e8",x:-27.2,z:0,yaw:Math.PI/2,mode:"target",speed:9.7,code:"CROSS-19"});else if(t==="pole"){const o=new he;o.position.set(.62,0,0);const a=new Wt({color:5067612,roughness:.45,metalness:.78}),c=new J(new Se(.4,.46,.46,20),new Wt({map:wr(5),color:10132895,roughness:.85}));c.position.y=.23,c.castShadow=!0,c.receiveShadow=!0,o.add(c);const l=new J(new Se(.145,.19,6.6,18),a);l.position.y=3.5,l.castShadow=!0,o.add(l);const h=new J(new Se(.24,.24,.1,18),a);h.position.y=.5,o.add(h);for(let p=0;p<3;p++){const g=new J(new Se(.2-p*.006,.205-p*.006,.2,18),new Wt({map:br("#ffb400","#111318"),roughness:.55}));g.position.y=1.05+p*.3,o.add(g)}const u=$i({width:384,height:256,bg:"#f2b100",border:"#15171b",accent:"#15171b",pattern:"none",lines:[{text:"POLE 04",y:92,size:96,color:"#15171b"},{text:"RIGID STEEL",y:192,size:40,color:"#15171b"}]}),d=new J(new Ce(.9,.6),new Wt({map:u,roughness:.5,metalness:.15}));d.position.set(0,2.65,.2),o.add(d),e.add(o),n.push({id:"pole",kind:"circle",x:.62,z:0,r:.27,material:"steel",matFactor:1.04,mass:1/0,alive:!0,mesh:o}),Fn(e,n,-4.6,-2),Fn(e,n,4.8,-2.4),fi(e,-6.6,25,[{text:"OFFSET POLE",y:86,size:86,color:"#f2efe8"},{text:"40% OVERLAP  //  67 KM/H",y:190,size:38,color:"#ff8a3d"}],{w:2.9,h:1.2,y:2.15,accent:"#ffb400",rotY:.1}),s.spawn={x:0,z:39,yaw:Math.PI},s.targetSpeed=18.6,s.accelMul=1.06,s.distance=38.8,s.cineCam.set(-7.5,2.6,-3.9),s.cineLook.set(.1,.95,3),s.hint="AUTO THROTTLE · A / D STEER TO LINE UP THE POLE",s.impactSign="POLE STRIKE"}else{s.auto=!1,s.targetSpeed=0,s.spawn={x:0,z:30,yaw:Math.PI},s.hint="W / S THROTTLE & BRAKE · A / D STEER · SPACE HANDBRAKE · SHIFT NITRO",s.impactSign="SANDBOX IMPACT",ln(e,n,{x:-7.8,z:24.5,rot:.32,length:3.4}),ln(e,n,{x:7.4,z:21.5,rot:-.25,length:3.4}),ln(e,n,{x:-8,z:7.2,rot:1.2,length:3.4}),ln(e,n,{x:7.8,z:1.8,rot:.45,length:3.4}),ln(e,n,{x:-7.4,z:-6.5,rot:1.35,length:3.4}),ln(e,n,{x:6.8,z:-15.5,rot:-.4,length:3.4});for(const r of[-7.4,-3.4,3.4,7.4])ln(e,n,{x:r,z:-21.6,length:3.5,id:"southWall"+r});Fn(e,n,-2.7,18.2),Fn(e,n,-3.35,18.75),Fn(e,n,4.9,3.6),Fn(e,n,5.45,4.15),Fn(e,n,-4.6,-4.2),Fn(e,n,2.8,-13),Fn(e,n,3.3,-12.45),Vi(e,n,8.2,-4.5,4),Vi(e,n,-8.6,18.6,3),Vi(e,n,9.4,11.2,3),Vi(e,n,-9,-13.5,4),fi(e,-7.2,34,[{text:"FREE ROAM",y:88,size:102,color:"#f2efe8"},{text:"NO RULES  //  JUST PHYSICS",y:196,size:36,color:"#ff8a3d"}],{w:3.2,h:1.3,y:2.3,accent:"#ff5a1f"}),fi(e,11.5,30,[{text:"CAUTION",y:92,size:90,color:"#ffb400"},{text:"FLAMMABLE BARRELS",y:196,size:36,color:"#ff8a3d"}],{w:2.5,h:1.1,y:2.1,accent:"#ffb400",rotY:-.25}),s.targets.push({defId:"terra",color:"#c7ae87",x:3.8,z:13.8,yaw:-Math.PI/2+.12,mode:"parked",code:"PARK-11"},{defId:"vanta",color:"#153a63",x:-4.1,z:1.3,yaw:.32,mode:"parked",code:"PARK-22"},{defId:"kestrel",color:"#c22026",x:3.6,z:-8.8,yaw:Math.PI-.22,mode:"parked",code:"PARK-33"},{defId:"terra",color:"#254d3d",x:-3.9,z:-15.4,yaw:.45,mode:"parked",code:"PARK-44"})}return Hg(n),s}function Gg(i){i&&(i.traverse(t=>{if(t.geometry&&t.geometry.dispose?.(),t.material){const e=Array.isArray(t.material)?t.material:[t.material];for(const n of e)n.map&&n.userData?.ownTexture&&n.map.dispose?.(),n.dispose?.()}}),i.parent?.remove(i))}const dn=(i,t,e)=>Math.max(t,Math.min(e,i)),Wg=(i,t,e)=>i+(t-i)*e;let Xg=0;class wl{constructor({car:t,def:e,x:n,z:s,yaw:r=0,mode:o="parked",targetSpeed:a=0,accelMul:c=1,isHero:l=!1,code:h=""}){this.id=++Xg,this.car=t,this.def=e,this.isHero=l,this.code=h,this.mode=o,this.pos={x:n,z:s},this.vel={x:0,z:0},this.yaw=r,this.omega=0,this.steer=0,this.steerAngle=0,this.throttle=0,this.brake=0,this.handbrake=o==="parked"?1:0,this.nitro=!1,this.forwardSpeed=0,this.lateralSpeed=0,this.accelForward=0,this.omegaTarget=0,this.prevVf=0,this.mass=e.mass,this.inertia=e.mass*(e.length*e.length+4*e.halfW*e.halfW)/12,this.invMass=1/this.mass,this.invI=1/this.inertia,this.accelMul=c,this.targetSpeed=a,this.maxSpeed=e.maxSpeed,this.brakePower=e.brakePower,this.wheelbase=e.wheelbase,this.circleR=e.halfW*.9,this.circleOff=e.length/2-this.circleR,this.circles=[this.circleOff,0,-this.circleOff],this.crashed=!1,this.autoCut=!1,this.lastHit=new Map,this.lastCarHit=new Map,this.offroad=!1,this.slip=0,this.nitroActive=!1,this.input={throttle:0,brake:0,steer:0,handbrake:0,nitro:!1},this.car.group.position.set(n,0,s),this.car.group.rotation.y=r}forward(){return{x:Math.sin(this.yaw),z:Math.cos(this.yaw)}}right(){return{x:Math.cos(this.yaw),z:-Math.sin(this.yaw)}}syncCar(){this.car.group.position.set(this.pos.x,0,this.pos.z),this.car.group.rotation.y=this.yaw,this.car.group.updateMatrixWorld(!0)}step(t,e){const n=this.mode,s=this.input,r=this.def;let o=this.forward(),a=this.right(),c=this.vel.x*o.x+this.vel.z*o.z,l=this.vel.x*a.x+this.vel.z*a.z;const h=Math.abs(c);let u=0,d=0,p=0,g=0,_=!1;if(n==="hero-auto")if(p=s.steer||0,this.autoCut)d=.55;else{const N=this.targetSpeed-c;c<this.targetSpeed+.25?u=dn(.42+N*.8,0,1):u=0}else if(n==="target")if(this.autoCut)d=.5;else{const N=this.targetSpeed-c;u=dn(.4+N*.8,0,1),c>this.targetSpeed+.3&&(u=0)}else n==="hero-free"?(u=s.throttle||0,d=s.brake||0,p=s.steer||0,g=s.handbrake?1:0,_=!!s.nitro&&u>0&&!g):g=1;this.throttle=u,this.brake=d,this.handbrake=g;const m=1-Math.exp(-9*t);this.steer+=(p-this.steer)*m;const f=.46/(1+h*.04);this.steerAngle=this.steer*f;const y=Math.abs(this.pos.x)>5.7&&Math.abs(this.pos.z)>5.7&&Math.abs(this.pos.x)<25.4&&this.pos.z<79.4&&this.pos.z>-25.4;this.offroad=y;const v=_?1.55:1,A=this.maxSpeed*v;let E=0;if(u>0)if(c<-.8)E=this.brakePower*u;else{const N=dn(c/A,0,1);E+=r.accel*this.accelMul*v*Math.pow(1-N,.62)*u*(y?.72:1)}if(d>0)if(c>.7)E-=this.brakePower*d;else{const N=dn(-c/13,0,1);E-=r.accel*.55*d*Math.pow(1-N,.7)}g>0&&(n!=="parked"?E-=Math.sign(c)*Math.min(Math.abs(c)/t,7.2)*g:E-=Math.sign(c)*Math.min(Math.abs(c)/t,5.5));const R=.0017*c*Math.abs(c)+(y?.9*Math.tanh(c*1.5):.28*Math.tanh(c*2.2));E-=R,n==="parked"&&Math.abs(c)<.12&&u===0&&(c=0,E=0),c+=E*t,!_&&c>this.maxSpeed&&(c-=Math.min(c-this.maxSpeed,3*t));const L=7.2+r.agility*.028,b=g&&n!=="parked"?1.8:n==="parked"?9:L*(y?.8:1),M=l;l*=Math.exp(-b*t),this.slip=Math.abs(M)+Math.abs(this.omega*.35)*(h>3?1:0);const P=g&&n!=="parked"?1.35:1;this.omegaTarget=c/this.wheelbase*Math.tan(this.steerAngle)*P,g&&n!=="parked"&&h>4&&(this.omegaTarget*=1.25);const z=1-Math.exp(-(n==="parked"?4:8.5)*t);this.omega+=(this.omegaTarget-this.omega)*z,this.omega*=Math.exp(-(n==="parked"?.7:.35)*t),this.yaw+=this.omega*t,o=this.forward(),a=this.right(),this.vel.x=o.x*c+a.x*l,this.vel.z=o.z*c+a.z*l,this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,this.forwardSpeed=c,this.lateralSpeed=l,this.accelForward=Wg(this.accelForward,(c-this.prevVf)/Math.max(t,1e-4),1-Math.exp(-10*t)),this.prevVf=c,this.nitroActive=_,this.syncCar()}}function _a(i,t){const e=i.forward();return{x:i.pos.x+e.x*t,z:i.pos.z+e.z*t}}function Ki(i,t,e,n){for(let r=0;r<2;r++)for(const o of i.circles){const a=_a(i,o);let c=0,l=0,h=0,u=null;if(t.kind==="box"){const y=a.x-t.x,v=a.z-t.z,A=Math.cos(t.rot),E=Math.sin(t.rot),R=y*A-v*E,L=y*E+v*A,b=dn(R,-t.hx,t.hx),M=dn(L,-t.hz,t.hz);let P=R-b,z=L-M;const N=Math.hypot(P,z);if(N>i.circleR)continue;let G,k;if(N>1e-5)G=P/N,k=z/N,h=i.circleR-N;else{const W=t.hx-Math.abs(R),rt=t.hz-Math.abs(L);W<rt?(G=Math.sign(R)||1,k=0,h=W+i.circleR):(G=0,k=Math.sign(L)||1,h=rt+i.circleR)}c=G*A+k*E,l=-G*E+k*A;const q=b*A+M*E+t.x,$=-b*E+M*A+t.z;u={x:q,z:$}}else{const y=a.x-t.x,v=a.z-t.z,A=Math.hypot(y,v),E=i.circleR+t.r;if(A>=E)continue;A>1e-5?(c=y/A,l=v/A):(c=1,l=0),h=E-A,u={x:t.x+c*t.r,z:t.z+l*t.r}}if(h<=0)continue;i.pos.x+=c*h,i.pos.z+=l*h,i.syncCar();const d=i.right();i.forward();const p={x:i.vel.x+i.omega*d.x*o,z:i.vel.z+i.omega*d.z*o},g=p.x*c+p.z*l;let _=0;if(g<-.05){const y=o*(c*d.x+l*d.z),v=i.invMass+i.invI*y*y,E=-(1+(t.material==="soft"?.05:t.material==="explosive"?.15:.12))*g/v;i.vel.x+=c*E*i.invMass,i.vel.z+=l*E*i.invMass,i.omega+=y*E*i.invI;const R=-l,L=c,b=p.x*R+p.z*L,M=o*(R*d.x+L*d.z),P=i.invMass+i.invI*M*M,z=t.material==="soft"?.65:t.material==="concrete"?.34:.26,N=dn(-b/P,-z*E,z*E);i.vel.x+=R*N*i.invMass,i.vel.z+=L*N*i.invMass,i.omega+=M*N*i.invI,_=-g}const m="s"+t.id,f=Ki.rec||(Ki.rec=new Map),w=f.get(i.id+m);_>(w?.speed||0)&&f.set(i.id+m,{speed:_,x:u.x,z:u.z,nx:c,nz:l,ob:t,off:o})}const s=Ki.rec;if(s){const r=i.id+"s"+t.id,o=s.get(r);if(o&&o.speed>1.7){const a=i.lastHit.get("s"+t.id)??-99;e-a>.22&&(i.lastHit.set("s"+t.id,e),n.onStaticHit?.(i,t,o.speed,o))}}}function qg(i,t,e,n,s){i.forward(),t.forward();const r=i.right(),o=t.right();for(let a=0;a<2;a++)for(const c of i.circles)for(const l of t.circles){const h=_a(i,c),u=_a(t,l);let d=h.x-u.x,p=h.z-u.z,g=Math.hypot(d,p);const _=i.circleR+t.circleR;if(g>=_)continue;g<1e-5&&(d=1,p=0,g=1);const m=d/g,f=p/g,w=_-g,y=i.invMass+t.invMass;i.pos.x+=m*w*(i.invMass/y),i.pos.z+=f*w*(i.invMass/y),t.pos.x-=m*w*(t.invMass/y),t.pos.z-=f*w*(t.invMass/y),i.syncCar(),t.syncCar();const v={x:i.vel.x+i.omega*r.x*c,z:i.vel.z+i.omega*r.z*c},A={x:t.vel.x+t.omega*o.x*l,z:t.vel.z+t.omega*o.z*l},E=v.x-A.x,R=v.z-A.z,L=E*m+R*f;let b=0;if(L<-.05){const G=c*(m*r.x+f*r.z),k=l*(m*o.x+f*o.z),q=i.invMass+t.invMass+i.invI*G*G+t.invI*k*k,$=-1.22*L/q;i.vel.x+=m*$*i.invMass,i.vel.z+=f*$*i.invMass,i.omega+=G*$*i.invI,t.vel.x-=m*$*t.invMass,t.vel.z-=f*$*t.invMass,t.omega-=k*$*t.invI;const W=-f,rt=m,lt=E*W+R*rt,_t=c*(W*r.x+rt*r.z),Nt=l*(W*o.x+rt*o.z),Yt=i.invMass+t.invMass+i.invI*_t*_t+t.invI*Nt*Nt,qt=dn(-lt/Yt,-.38*$,.38*$);i.vel.x+=W*qt*i.invMass,i.vel.z+=rt*qt*i.invMass,i.omega+=_t*qt*i.invI,t.vel.x-=W*qt*t.invMass,t.vel.z-=rt*qt*t.invMass,t.omega-=Nt*qt*t.invI,b=-L}const M=i.id+":"+t.id,P=s.get(M),z=u.x+m*t.circleR,N=u.z+f*t.circleR;b>(P?.speed||0)&&s.set(M,{a:i,b:t,speed:b,x:z,z:N,nx:m,nz:f})}}function Yg(i,t,e,n,s={}){for(const o of i)o.step(e,n);Ki.rec=new Map;for(const o of i)for(const a of t)a.alive&&Ki(o,a,n,s);Ki.rec=null;const r=new Map;for(let o=0;o<i.length;o++)for(let a=o+1;a<i.length;a++)qg(i[o],i[a],n,s,r);for(const o of r.values()){if(o.speed<=1.7)continue;const{a,b:c}=o;a.id+""+c.id;const l=Math.max(a.lastCarHit.get(c.id)??-99,c.lastCarHit.get(a.id)??-99);n-l<.24||(a.lastCarHit.set(c.id,n),c.lastCarHit.set(a.id,n),s.onCarHit?.(a,c,o))}for(const o of i)(o.pos.z>110||o.pos.z<-60||Math.abs(o.pos.x)>60)&&(o.pos.x=dn(o.pos.x,-24,24),o.pos.z=dn(o.pos.z,-24,78),o.vel.x*=-.2,o.vel.z*=-.2,o.syncCar())}function yh(i,t){i.def;const e=i.car,n=dn(-i.accelForward*.0055,-.032,.042),s=dn(i.forwardSpeed*i.omega*.0085,-.055,.055);e.updateVisual(t,{forwardSpeed:i.forwardSpeed,steerAngle:i.steerAngle,pitch:n,roll:s,brake:i.brake,throttle:i.throttle})}const ft=(i=1,t=0)=>t+Math.random()*(i-t),Mo=(i,t,e)=>Math.max(t,Math.min(e,i));class bl{constructor(t,e,n){this.max=e,this.parts=[],this.geo=new Ie,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.geo.setAttribute("position",new we(this.pos,3).setUsage(Bs)),this.geo.setAttribute("aColor",new we(this.col,3).setUsage(Bs)),this.geo.setAttribute("aSize",new we(this.size,1).setUsage(Bs)),this.geo.setAttribute("aAlpha",new we(this.alpha,1).setUsage(Bs)),this.geo.setDrawRange(0,0),this.mat=new Rn({transparent:!0,depthWrite:!1,blending:n?yo:gi,uniforms:{uScale:{value:800},uAdd:{value:n?1:0}},vertexShader:`
        attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
        varying vec3 vColor; varying float vAlpha; uniform float uScale;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * uScale / max(0.25, -mv.z), 1.0, 640.0);
          vColor = aColor; vAlpha = aAlpha;
        }`,fragmentShader:`
        varying vec3 vColor; varying float vAlpha; uniform float uAdd;
        void main(){
          vec2 p = gl_PointCoord - 0.5;
          float r = length(p) * 2.0;
          if (r > 1.0) discard;
          float soft = smoothstep(1.0, 0.05, r);
          soft = soft * soft;
          if (uAdd > 0.5) gl_FragColor = vec4(vColor * vAlpha * soft, 1.0);
          else gl_FragColor = vec4(vColor, vAlpha * soft);
        }`}),this.points=new ad(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=n?9:8,t.add(this.points)}add(t){this.parts.length>=this.max&&this.parts.shift(),this.parts.push({x:t.x,y:t.y,z:t.z,vx:t.vx||0,vy:t.vy||0,vz:t.vz||0,age:0,life:t.life||1,s0:t.s0||.2,s1:t.s1??(t.s0||.2)*2,c0:t.c0||[1,1,1],c1:t.c1||t.c0||[1,1,1],a0:t.a0??1,a1:t.a1??0,drag:t.drag??1.2,grav:t.grav??0,wind:t.wind??0})}update(t,e){this.mat.uniforms.uScale.value=e;const n=this.parts;let s=0;for(let r=0;r<n.length;r++){const o=n[r];if(o.age+=t,o.age>=o.life)continue;const a=o.age/o.life,c=Math.exp(-o.drag*t);o.vx*=c,o.vz*=c,o.vy=o.vy*c+o.grav*t,o.wind&&(o.vx+=o.wind*t),o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.y<.03&&(o.y=.03,o.vy=Math.abs(o.vy)*.25,o.vx*=.7,o.vz*=.7),n[s++]=o;const l=s-1;this.pos[l*3]=o.x,this.pos[l*3+1]=o.y,this.pos[l*3+2]=o.z,this.size[l]=o.s0+(o.s1-o.s0)*a,this.alpha[l]=o.a0+(o.a1-o.a0)*a,this.col[l*3]=o.c0[0]+(o.c1[0]-o.c0[0])*a,this.col[l*3+1]=o.c0[1]+(o.c1[1]-o.c0[1])*a,this.col[l*3+2]=o.c0[2]+(o.c1[2]-o.c0[2])*a}n.length=s,this.geo.setDrawRange(0,s),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0}}class Zg{constructor(t){this.scene=t,this.smokePool=new bl(t,1100,!1),this.glowPool=new bl(t,1100,!0),this.debris=[],this.burning=[],this.engineFx=new Map,this.shards=[],this.flashes=[];for(let e=0;e<4;e++){const n=new Zn(16747066,0,34,2);n.position.set(0,-100,0),t.add(n),this.flashes.push({light:n,t:0,life:1,max:0})}this.flashIdx=0,this._initSkid(),this._initShards()}_initSkid(){const t=new Ce(.24,.72),e=new Mi({color:328966,transparent:!0,opacity:.58,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.skid=new la(t,e,320),this.skid.frustumCulled=!1,this.skid.renderOrder=2;const n=new Te;n.scale.setScalar(0),n.updateMatrix();for(let s=0;s<320;s++)this.skid.setMatrixAt(s,n.matrix);this.scene.add(this.skid),this.skidIdx=0,this._dummy=new Te,this._flatQ=new Bn().setFromEuler(new Ze(-Math.PI/2,0,0)),this._yAxis=new D(0,1,0)}_initShards(){const t=new Oa(.07,0),e=new Ms({color:11129834,roughness:.08,metalness:.3,transparent:!0,opacity:.75,envMapIntensity:2,flatShading:!0});this.shardMesh=new la(t,e,160),this.shardMesh.frustumCulled=!1,this.shardMesh.count=160;const n=new Te;n.scale.setScalar(0),n.updateMatrix();for(let s=0;s<160;s++)this.shardMesh.setMatrixAt(s,n.matrix);this.scene.add(this.shardMesh),this.shardIdx=0;for(let s=0;s<160;s++)this.shards.push({active:!1})}setViewport(t,e){this.uScale=t*.5/Math.tan(e*Math.PI/360)}addSkid(t,e,n,s=1){const r=this._dummy;r.position.set(t,.042,e),r.quaternion.setFromAxisAngle(this._yAxis,n).multiply(this._flatQ),r.scale.set(s,1,1),r.updateMatrix(),this.skid.setMatrixAt(this.skidIdx,r.matrix),this.skidIdx=(this.skidIdx+1)%320,this.skid.instanceMatrix.needsUpdate=!0}skidPair(t){const e=t.forward(),n=t.right(),s=t.def,r=s.wheels.rearZ,o=s.wheels.trackX;for(const a of[-1,1]){const c=t.pos.x+e.x*r+n.x*a*o,l=t.pos.z+e.z*r+n.z*a*o;this.addSkid(c,l,t.yaw)}}smokeBurst(t,e,n=1,s={}){for(let r=0;r<n;r++)this.smokePool.add({x:t.x+ft(.3,-.3),y:t.y+ft(.15,0),z:t.z+ft(.3,-.3),vx:(e?.x||0)*.35+ft(1.1,-.6),vy:ft(.9,.15)+(s.rise||0),vz:(e?.z||0)*.35+ft(1.1,-.6),life:ft(s.life||1.9,(s.life||1.9)*.55),s0:ft(s.s0||.5,(s.s0||.5)*.5),s1:ft(s.s1||2.6,(s.s1||2.6)*.6),c0:s.c0||[.52,.54,.57],c1:s.c1||[.22,.23,.26],a0:s.a0??.55,a1:0,drag:s.drag??1,grav:s.grav??.35,wind:s.wind??.15})}sparkBurst(t,e,n=14,s=7){for(let r=0;r<n;r++){const o=e?.x||0,a=e?.y||0,c=e?.z||0,l=ft(s*1.3,s*.25);this.glowPool.add({x:t.x+ft(.18,-.18),y:t.y+ft(.2,-.1),z:t.z+ft(.18,-.18),vx:o*l*.7+ft(l*.65,-l*.65),vy:ft(l*.85,.2)+a*l*.4,vz:c*l*.7+ft(l*.65,-l*.65),life:ft(.7,.22),s0:ft(.12,.045),s1:ft(.03,.01),c0:[3.2,1.7,.55],c1:[1.4,.25,.04],a0:1,a1:0,drag:.8,grav:-13})}}flame(t,e,n=1,s=.55){this.glowPool.add({x:t.x+ft(.22,-.22),y:t.y+ft(.1,-.05),z:t.z+ft(.22,-.22),vx:(e?.x||0)*.35+ft(.7,-.7),vy:ft(2.6,.9)*n,vz:(e?.z||0)*.35+ft(.7,-.7),life:ft(s,s*.45),s0:ft(.85,.42)*n,s1:ft(.2,.05)*n,c0:[3.4,1.25,.22],c1:[1.5,.16,.02],a0:.95,a1:0,drag:1.1,grav:1.8})}dust(t,e,n=2,s=[.56,.48,.39]){for(let r=0;r<n;r++)this.smokePool.add({x:t.x+ft(.35,-.35),y:.12,z:t.z+ft(.35,-.35),vx:(e?.x||0)*.15+ft(.7,-.7),vy:ft(.8,.2),vz:(e?.z||0)*.15+ft(.7,-.7),life:ft(1.4,.6),s0:ft(.45,.25),s1:ft(2.1,1.1),c0:s,c1:[s[0]*.7,s[1]*.7,s[2]*.7],a0:.36,a1:0,drag:1.4,grav:.1,wind:.3})}glassBurst(t,e,n){const s=e||{x:0,z:0};for(let r=0;r<34;r++)this.glowPool.add({x:t.x+ft(.4,-.4),y:t.y+ft(.25,-.25),z:t.z+ft(.4,-.4),vx:(n?.x||0)*.55+s.x*ft(4.5,.5)+ft(3,-3),vy:ft(4.2,.6),vz:(n?.z||0)*.55+s.z*ft(4.5,.5)+ft(3,-3),life:ft(1.2,.45),s0:ft(.13,.05),s1:ft(.04,.015),c0:[1.5,2,2.35],c1:[.7,.95,1.1],a0:.95,a1:0,drag:.5,grav:-11});for(let r=0;r<22;r++){const o=this.shards[this.shardIdx];this.shardIdx,this.shardIdx=(this.shardIdx+1)%160,o.active=!0,o.age=0,o.life=ft(3.2,1.6),o.x=t.x+ft(.35,-.35),o.y=t.y+ft(.25,-.15),o.z=t.z+ft(.35,-.35),o.vx=(n?.x||0)*.5+s.x*ft(4,.3)+ft(3.4,-3.4),o.vy=ft(4.4,.5),o.vz=(n?.z||0)*.5+s.z*ft(4,.3)+ft(3.4,-3.4),o.rx=ft(9,-9),o.ry=ft(9,-9),o.rz=ft(9,-9),o.scale=ft(1.35,.4),o.q=new Bn().setFromEuler(new Ze(ft(6),ft(6),ft(6)))}}explosion(t,e=1){for(let n=0;n<46;n++)this.flame({x:t.x,y:t.y+ft(.5,0),z:t.z},{x:0,z:0},ft(2.2,1)*e,ft(.95,.4));this.sparkBurst({x:t.x,y:t.y+.5,z:t.z},{x:0,y:1,z:0},64,15*e),this.smokeBurst({x:t.x,y:t.y+.6,z:t.z},{x:0,z:0},28,{s0:1.2,s1:6.5,life:3.8,c0:[.14,.13,.13],c1:[.05,.05,.06],a0:.72,rise:1.2}),this.fireFlash({x:t.x,y:t.y+1.5,z:t.z},620*e,16),this.burning.push({x:t.x,z:t.z,age:0,life:5.5,scale:e})}fireFlash(t,e,n=26){const s=this.flashes[this.flashIdx];this.flashIdx=(this.flashIdx+1)%this.flashes.length,s.light.position.set(t.x,t.y,t.z),s.light.intensity=e,s.light.distance=n,s.t=0,s.life=.55,s.max=e}spawnDebris(t,e){const n=t.kind==="wheel"?e.wheels.radius*.93:t.kind==="bumper"?.11:t.kind==="spoiler"?.05:.07,s=t.object;s.traverse?.(r=>{r.isMesh&&(r.castShadow=!0)}),this.debris.push({obj:s,kind:t.kind,vx:t.vx,vy:t.vy,vz:t.vz,avx:t.avx,avy:t.avy,avz:t.avz,floor:n,age:0,bounces:0,settled:!1})}_engineFx(t){let e=this.engineFx.get(t.id);if(!e){const n=new Zn(16742952,0,10,2),s=t.def.hood[1]-(t.def.hood[1]-t.def.hood[0])*.42;n.position.set(0,t.car.loft.topAt(s)+.35,s),t.car.group.add(n),e={light:n,smokeAcc:0,fireAcc:0},this.engineFx.set(t.id,e)}return e}_updateEngine(t,e,n){const s=t.car.zones,r=Math.max(s.front,s.rear*.6,(s.left+s.right)*.4),o=this._engineFx(t);if(!(t.car.zones.front>52||t.car.zones.left+t.car.zones.right>92)){o.light.intensity=0;return}const c=t.def.hood[1]-(t.def.hood[1]-t.def.hood[0])*.42,l=t.car.group.localToWorld(new D(ft(.25,-.25),t.car.loft.topAt(c)+.08,c)),h=Mo((r-48)/52,0,1);for(o.smokeAcc+=e*(4+h*26);o.smokeAcc>=1;){o.smokeAcc-=1;const u=t.car.zones.front>78;this.smokePool.add({x:l.x+ft(.35,-.35),y:l.y+ft(.1,-.05),z:l.z+ft(.35,-.35),vx:t.vel.x*.22+ft(.55,-.45),vy:ft(1.5,.55)+h,vz:t.vel.z*.22+ft(.55,-.45),life:ft(2.6,1.2),s0:ft(.42,.22),s1:ft(2.8,1.5)+h,c0:u?[.16,.15,.15]:[.72,.74,.77],c1:u?[.08,.08,.09]:[.38,.4,.43],a0:Mo(.36+h*.3,0,.65),a1:0,drag:1,grav:.45,wind:.25})}if(t.car.zones.front>82){const u=12+Math.sin(n*31+t.id)*5+Math.sin(n*17.3)*4;for(o.light.intensity=u,o.fireAcc+=e*(6+h*16);o.fireAcc>=1;)o.fireAcc-=1,this.flame({x:l.x,y:l.y+.05,z:l.z},t.vel,ft(.75,.4),ft(.55,.3))}else o.light.intensity=0}updateVehicle(t,e){const n=Math.abs(t.forwardSpeed),s=t.slip>2.6&&n>3.5,r=t.handbrake>0&&t.mode!=="parked"&&n>3.5,o=t.def,a=t.forward(),c=t.right();if(s||r)for(t._skidAcc=(t._skidAcc||0)+n*e,t._skidAcc>.34&&!t.offroad&&(t._skidAcc=0,this.skidPair(t)),t._tireSmoke=(t._tireSmoke||0)+e*(8+Math.min(24,t.slip*4));t._tireSmoke>1;){t._tireSmoke-=1;const l=Math.random()>.5?1:-1,h=t.pos.x+a.x*o.wheels.rearZ+c.x*l*o.wheels.trackX,u=t.pos.z+a.z*o.wheels.rearZ+c.z*l*o.wheels.trackX;this.smokeBurst({x:h,y:.12,z:u},t.vel,1,{s0:.45,s1:2.3,life:1.5,a0:.3,c0:[.68,.68,.7],c1:[.45,.46,.48],rise:.2})}if(t.offroad&&n>5)for(t._dustAcc=(t._dustAcc||0)+e*(4+n*.5);t._dustAcc>1;){t._dustAcc-=1;const l=t.pos.x+a.x*o.wheels.rearZ+ft(.5,-.5),h=t.pos.z+a.z*o.wheels.rearZ+ft(.5,-.5);this.dust({x:l,y:.05,z:h},t.vel,1)}}update(t,e,n){for(const o of n)this.updateVehicle(o,t),this._updateEngine(o,t,e);this.smokePool.update(t,this.uScale||800),this.glowPool.update(t,this.uScale||800);for(let o=this.burning.length-1;o>=0;o--){const a=this.burning[o];if(a.age+=t,a.age>a.life){this.burning.splice(o,1);continue}const c=1-a.age/a.life;for(a._fa=(a._fa||0)+t*22*c*a.scale;a._fa>1;)a._fa-=1,this.flame({x:a.x+ft(.25,-.25),y:.15,z:a.z+ft(.25,-.25)},{x:0,z:0},ft(1.3,.5)*a.scale,ft(.8,.35));for(a._sa=(a._sa||0)+t*9*c*a.scale;a._sa>1;)a._sa-=1,this.smokePool.add({x:a.x+ft(.4,-.4),y:.7,z:a.z+ft(.4,-.4),vx:ft(.6,-.4),vy:ft(2.2,1),vz:ft(.6,-.4),life:ft(4,2.2),s0:.6,s1:5.5,c0:[.16,.14,.14],c1:[.07,.07,.08],a0:.55,a1:0,drag:.8,grav:.55,wind:.3})}for(let o=this.debris.length-1;o>=0;o--){const a=this.debris[o];if(a.age+=t,a.age>40){this.scene.remove(a.obj),this.debris.splice(o,1);continue}a.settled||(a.vy-=19*t,a.obj.position.x+=a.vx*t,a.obj.position.y+=a.vy*t,a.obj.position.z+=a.vz*t,a.obj.rotateX(a.avx*t),a.obj.rotateY(a.avy*t),a.obj.rotateZ(a.avz*t),a.obj.position.y<a.floor&&(a.obj.position.y=a.floor,a.vy<-1.2?(a.vy=-a.vy*.3,a.vx*=.62,a.vz*=.62,a.avx*=.55,a.avy*=.6,a.avz*=.55,a.bounces++,(a.kind==="bumper"||a.kind==="wheel")&&this.sparkBurst({x:a.obj.position.x,y:.1,z:a.obj.position.z},{x:0,y:1,z:0},5,3)):(a.vy=0,a.vx*=Math.exp(-7*t),a.vz*=Math.exp(-7*t),a.avx*=.2,a.avy*=.2,a.avz*=.2,Math.abs(a.vx)+Math.abs(a.vz)<.25&&(a.settled=!0,a.vx=a.vz=0,a.avx=a.avy=a.avz=0))),a.obj.position.y<-4&&(this.scene.remove(a.obj),this.debris.splice(o,1)))}const s=this._dummy;let r=!1;for(let o=0;o<160;o++){const a=this.shards[o];if(a.active){if(a.age+=t,a.age>=a.life){a.active=!1,s.position.set(0,-50,0),s.scale.setScalar(0),s.quaternion.identity(),s.updateMatrix(),this.shardMesh.setMatrixAt(o,s.matrix),r=!0;continue}a.vy-=15*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<.04&&(a.y=.04,a.vy<-1?(a.vy=-a.vy*.28,a.vx*=.6,a.vz*=.6,a.rx*=.5,a.ry*=.5,a.rz*=.5):(a.vx*=.8,a.vz*=.8,a.vy=0)),a.q.multiply(new Bn().setFromEuler(new Ze(a.rx*t,a.ry*t,a.rz*t))),s.position.set(a.x,a.y,a.z),s.quaternion.copy(a.q),s.scale.setScalar(a.scale),s.updateMatrix(),this.shardMesh.setMatrixAt(o,s.matrix),r=!0}}r&&(this.shardMesh.instanceMatrix.needsUpdate=!0);for(const o of this.flashes)if(o.light.intensity>0){o.t+=t;const a=Mo(1-o.t/o.life,0,1);o.light.intensity=o.max*a*a,a<=0&&(o.light.intensity=0)}}reset(){this.smokePool.parts.length=0,this.glowPool.parts.length=0;for(const e of this.debris)this.scene.remove(e.obj);this.debris=[],this.burning=[];for(const e of this.engineFx.values())e.light.parent?.remove(e.light);this.engineFx.clear();for(const e of this.shards)e.active=!1;const t=this._dummy;t.position.set(0,-60,0),t.scale.setScalar(0),t.quaternion.identity(),t.updateMatrix();for(let e=0;e<160;e++)this.shardMesh.setMatrixAt(e,t.matrix);this.shardMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<320;e++)this.skid.setMatrixAt(e,t.matrix);this.skid.instanceMatrix.needsUpdate=!0,this.skidIdx=0,this.shardIdx=0;for(const e of this.flashes)e.light.intensity=0,e.t=e.life}}class $g{constructor(){this.ctx=null,this.muted=!1,this.ready=!1,this.engine=null,this.screech=null,this.noiseBuf=null}init(){if(this.ready){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.muted?0:.55;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=18,n.ratio.value=6,n.attack.value=.004,n.release.value=.22,this.master.connect(n),n.connect(e.destination);const s=e.sampleRate*2,r=e.createBuffer(1,s,e.sampleRate),o=r.getChannelData(0);for(let a=0;a<s;a++)o[a]=Math.random()*2-1;this.noiseBuf=r,this._buildLoops(),this.ready=!0}_buildLoops(){const t=this.ctx,e=t.createOscillator();e.type="sawtooth";const n=t.createOscillator();n.type="square";const s=t.createOscillator();s.type="sine";const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=420,r.Q.value=1.4;const o=t.createGain();o.gain.value=0,e.connect(r),n.connect(r),s.connect(r),r.connect(o),o.connect(this.master),e.start(),n.start(),s.start(),this.engine={o1:e,o2:n,o3:s,filt:r,g:o};const a=t.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=1500,c.Q.value=5.5;const l=t.createGain();l.gain.value=0,a.connect(c),c.connect(l),l.connect(this.master),a.start(),this.screech={sg:l,bp:c}}updateEngine(t,e,n,s=1){if(!this.ready||!this.engine)return;const r=this.ctx.currentTime,o=Math.abs(t),a=Math.min(3,Math.floor(o/17)),c=o-a*15.5,l=62+Math.max(0,c)*6.2+e*24+o*.9;this.engine.o1.frequency.setTargetAtTime(l,r,.06),this.engine.o2.frequency.setTargetAtTime(l*1.503,r,.06),this.engine.o2.detune.setTargetAtTime(Math.sin(performance.now()*.002)*9,r,.05),this.engine.o3.frequency.setTargetAtTime(l*.5,r,.06),this.engine.filt.frequency.setTargetAtTime(260+o*34+e*520,r,.08);const h=n?(.028+e*.034+o*8e-4)*s:0;this.engine.g.gain.setTargetAtTime(h,r,.09)}setScreech(t){if(!this.ready||!this.screech)return;const e=this.ctx.currentTime;this.screech.sg.gain.setTargetAtTime(Math.min(.16,Math.max(0,t)*.018),e,.06),this.screech.bp.frequency.setTargetAtTime(1250+Math.min(1400,t*80),e,.1)}_noise(t,{type:e="lowpass",freq:n=1200,q:s=.7,gain:r=.5,sweepTo:o=null,attack:a=.006}={}){if(!this.ready)return;const c=this.ctx,l=c.currentTime,h=c.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0,h.playbackRate.value=.8+Math.random()*.4;const u=c.createBiquadFilter();u.type=e,u.frequency.setValueAtTime(n,l),u.Q.value=s,o&&u.frequency.exponentialRampToValueAtTime(Math.max(30,o),l+t);const d=c.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),l+a),d.gain.exponentialRampToValueAtTime(1e-4,l+t),h.connect(u),u.connect(d),d.connect(this.master),h.start(l,Math.random()*1.5),h.stop(l+t+.05)}_tone(t,e,n,s,r="sine"){if(!this.ready)return;const o=this.ctx,a=o.currentTime,c=o.createOscillator();c.type=r,c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(Math.max(15,e),a+n);const l=o.createGain();l.gain.setValueAtTime(Math.max(2e-4,s),a),l.gain.exponentialRampToValueAtTime(1e-4,a+n),c.connect(l),l.connect(this.master),c.start(a),c.stop(a+n+.03)}crash(t,e="concrete"){if(!this.ready)return;const n=Math.min(1.25,.25+t);this._noise(.55+n*.45,{type:"lowpass",freq:2400+n*2400,sweepTo:120,q:.8,gain:.55*n}),this._tone(95,28,.45+n*.25,.75*n,"sine"),e==="steel"?(this._noise(.9,{type:"bandpass",freq:620,q:7,gain:.3*n}),this._tone(210,90,.7,.08*n,"triangle")):e==="car"?(this._noise(.36,{type:"bandpass",freq:1700,q:1.6,gain:.35*n}),this._tone(140,55,.3,.22*n,"square")):e==="soft"?this._noise(.25,{type:"lowpass",freq:500,gain:.22*n}):this._noise(.3,{type:"bandpass",freq:1100,q:.9,gain:.32*n})}glass(){if(this.ready)for(let t=0;t<7;t++)setTimeout(()=>{this.ready&&(this._noise(.16+Math.random()*.2,{type:"highpass",freq:3800+Math.random()*3200,q:.6,gain:.16+Math.random()*.12,attack:.001}),this._tone(4200+Math.random()*3600,2400,.1+Math.random()*.12,.035,"triangle"))},t*22+Math.random()*30)}explosion(){this.ready&&(this._noise(1.4,{type:"lowpass",freq:2e3,sweepTo:70,q:.5,gain:1.15}),this._tone(68,22,1,1,"sine"),this._tone(140,42,.35,.3,"sawtooth"))}click(){this._tone(640,320,.06,.05,"triangle")}beep(t=440,e=.12,n=.07){this._tone(t,t,e,n,"square")}setMuted(t){this.muted=t,this.ready&&this.master.gain.setTargetAtTime(t?0:.55,this.ctx.currentTime,.04)}}const at=i=>document.getElementById(i),nn=(i,t,e)=>Math.max(t,Math.min(e,i)),Kg=(i,t,e)=>i+(t-i)*e,_r=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Jg=i=>(i=nn(i,0,1),i*i*(3-2*i)),Qn=i=>String(i).padStart(2,"0");function Sh(i){i=Math.max(0,i);const t=Math.floor(i/60),e=Math.floor(i%60),n=Math.floor(i*100%100);return`${Qn(t)}:${Qn(e)}.${Qn(n)}`}function wh(i){i&&i.traverse?.(t=>{if(t.isMesh){t.geometry?.dispose?.();const e=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(const n of e)if(n){for(const s of["map","emissiveMap","roughnessMap","normalMap","alphaMap"])n[s]?.dispose?.();n.dispose?.()}}})}function bh(i){if(i){for(const t of i.glassPanes||[])t.tex?.dispose?.();wh(i.group),i.group.parent?.remove(i.group)}}const O={canvas:at("gl"),clock:at("clock"),helpBtn:at("helpBtn"),soundBtn:at("soundBtn"),toast:at("toast"),showroom:at("showroom"),prevCar:at("prevCar"),nextCar:at("nextCar"),carIndex:at("carIndex"),carName:at("carName"),carClass:at("carClass"),statPower:at("statPower"),statMass:at("statMass"),statRigidity:at("statRigidity"),barPower:at("barPower"),barArmour:at("barArmour"),barAgility:at("barAgility"),swatches:at("swatches"),paintName:at("paintName"),configNote:at("configNote"),scenarioGrid:at("scenarioGrid"),scenarioDesc:at("scenarioDesc"),startBtn:at("startBtn"),ctaSub:at("ctaSub"),specCode:at("specCode"),specMass:at("specMass"),hud:at("hud"),hudNo:at("hudNo"),hudState:at("hudState"),hudTitle:at("hudTitle"),hudSub:at("hudSub"),hudTime:at("hudTime"),hudHint:at("hudHint"),slowBtn:at("slowBtn"),camBtn:at("camBtn"),camLabel:at("camLabel"),endBtn:at("endBtn"),pauseBtn:at("pauseBtn"),impactBanner:at("impactBanner"),impactBannerTitle:at("impactBannerTitle"),impactBannerForce:at("impactBannerForce"),damageStatus:at("damageStatus"),damageValue:at("damageValue"),integrityValue:at("integrityValue"),zoneBarFront:at("zoneBarFront"),zoneBarRear:at("zoneBarRear"),zoneBarLeft:at("zoneBarLeft"),zoneBarRight:at("zoneBarRight"),zoneRear:at("zoneRear"),zoneLeft:at("zoneLeft"),zoneRight:at("zoneRight"),zoneRoof:at("zoneRoof"),zoneFront:at("zoneFront"),gaugeTicks:at("gaugeTicks"),gaugeArc:at("gaugeArc"),gearLabel:at("gearLabel"),speedValue:at("speedValue"),nitroTag:at("nitroTag"),driveMode:at("driveMode"),powerReadout:at("powerReadout"),telemetryState:at("telemetryState"),peakForce:at("peakForce"),peakG:at("peakG"),peakDelta:at("peakDelta"),crushDepth:at("crushDepth"),eventLog:at("eventLog"),touch:at("touch"),countdown:at("countdown"),countdownKicker:at("countdownKicker"),countdownNum:at("countdownNum"),countdownText:at("countdownText"),impactFlash:at("impactFlash"),result:at("result"),resultCode:at("resultCode"),resultCar:at("resultCar"),gradeLetter:at("gradeLetter"),gradeLabel:at("gradeLabel"),gradeSub:at("gradeSub"),resDamage:at("resDamage"),resForce:at("resForce"),resG:at("resG"),resDelta:at("resDelta"),resCrush:at("resCrush"),resAirbags:at("resAirbags"),resParts:at("resParts"),resGlass:at("resGlass"),resOccupant:at("resOccupant"),resultNote:at("resultNote"),againBtn:at("againBtn"),labBtn:at("labBtn"),pause:at("pause"),resumeBtn:at("resumeBtn"),restartBtn:at("restartBtn"),quitBtn:at("quitBtn"),help:at("help"),helpCloseBtn:at("helpCloseBtn")},Ga=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&innerWidth<1100,C={screen:"showroom",carIdx:0,paintIdx:0,scenarioIdx:0,scenario:null,scenDef:null,vehicles:[],hero:null,runTime:0,simTime:0,countdownT:0,countdownStep:-1,goT:-1,slowmo:!1,camMode:0,shake:0,elapsed:0,impactTime:-1,lastMainLog:-9,peakForce:0,peakG:0,peakDelta:0,crush:0,barrelCount:0,fireSeen:!1,resultT:0,resultStartAngle:0,bannerT:0,pausedFrom:null,pendingExplosions:[],eventCount:0,keys:new Set,touch:{left:!1,right:!1,gas:!1,brake:!1,handbrake:!1,nitro:!1}},$t={showroomTimer:0,toastTimer:0,helpOpen:!1,helpResume:null,lastClockSec:-1,telemetryAcc:0,audioAcc:0,cached:{},flashTimer:0},ge={angle:.52,target:.52,dragging:!1,lastX:0,idle:0},sn=new Cg({canvas:O.canvas,antialias:!0,powerPreference:"high-performance",stencil:!1});sn.setPixelRatio(Math.min(window.devicePixelRatio||1,Ga?1.6:2));sn.setSize(innerWidth,innerHeight,!1);sn.outputColorSpace=We;sn.toneMapping=Dl;sn.toneMappingExposure=1.06;sn.shadowMap.enabled=!0;sn.shadowMap.type=Il;const Ye=new Ql,Wa=Og(Ye),Xa=new he;Xa.name="world-root";Ye.add(Xa);try{const i=new pa(sn),t=new Pg;Ye.environment=i.fromScene(t,.04).texture,Ye.environmentIntensity=.5,t.dispose?.(),i.dispose()}catch(i){console.warn("Environment map unavailable",i)}const Qe=new tn(36,innerWidth/innerHeight,.12,720);Ye.add(Qe);const Be=new Zg(Ye),ne=new $g;ne.muted=localStorage.getItem("crashlab-muted")==="1";const Et={actualPos:new D(5.8,2.55,7.35),actualLook:new D(-2,.8,-.5),fov:36,chasePos:new D,chaseLook:new D,cinePos:new D,cineLook:new D,introPos:new D,introLook:new D,cineInit:!1},bs=["CHASE","CINEMATIC","HOOD"],xa=240,jg=112*(210*Math.PI/180);let Re=null;function qa(i=!1){Re&&(Ye.remove(Re.group),bh(Re),Re=null);const t=En[C.carIdx],e=t.colors[C.paintIdx]||t.colors[0];Re=new ga(t,e.hex,Ye),Re.group.position.set(0,.187,0),Re.group.rotation.y=ge.angle,Ye.add(Re.group),Re.updateVisual(.016,{forwardSpeed:0,steerAngle:0,pitch:0,roll:0,brake:0}),i&&(ge.angle=.52,ge.target=.52,ge.idle=0,Re.group.rotation.y=ge.angle)}function Eh(){const i=En[C.carIdx];O.swatches.innerHTML="",i.colors.forEach((t,e)=>{const n=document.createElement("button");n.type="button",n.className="swatch"+(e===C.paintIdx?" active":""),n.style.background=t.hex,n.title=t.name,n.setAttribute("aria-label",t.name+" paint"),n.addEventListener("click",()=>Qg(e)),O.swatches.appendChild(n)}),O.paintName.textContent=i.colors[C.paintIdx].name}function Ya(){const i=En[C.carIdx];O.carIndex.textContent=`${Qn(C.carIdx+1)} / ${Qn(En.length)}`,O.carName.textContent=i.name,O.carClass.textContent=i.klass.toUpperCase(),O.statPower.textContent=i.power,O.statMass.textContent=i.mass.toLocaleString("en-US"),O.statRigidity.textContent=i.rigidity,O.barPower.style.width=nn(i.power/640*100,12,100)+"%",O.barArmour.style.width=nn(i.rigidity,10,100)+"%",O.barAgility.style.width=nn(i.agility,10,100)+"%",O.specCode.textContent="#"+i.code,O.specMass.textContent=i.mass.toLocaleString("en-US"),Eh()}function Th(i){C.carIdx=(C.carIdx+i+En.length)%En.length,C.paintIdx=0,Ya(),qa(!0),t_()}function Qg(i){const t=En[C.carIdx];i===C.paintIdx||!t.colors[i]||(C.paintIdx=i,Eh(),Re&&Re.setPaint(t.colors[i].hex),ne.click())}function t_(){const i=document.querySelector(".car-card");i?.animate&&i.animate([{opacity:.35,transform:"translateX(10px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.8,.2,1)"})}const El={barrier:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3.5v17M8.2 5.5v13"/><path d="M12.5 12h8.5M17.5 8.2 21.3 12l-3.8 3.8"/><path d="M12.5 7.6 14.6 7M12.5 16.4l2.1.6"/></svg>',tbone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="9.4" y="2" width="5.6" height="11.5" rx="2"/><rect x="2" y="12.6" width="12.6" height="5.6" rx="2"/><path d="M9.4 19.2h12.4"/><path d="M12.2 5.6v3.4M4.9 15.4h4.2"/><path d="M15.2 15.4h1.6"/></svg>',pole:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16.2 2.5v19"/><path d="M2.5 15.5h6l2.4 2.7v3.3H8.3"/><path d="M2.5 15.5 4.6 12h3.2l2.2 2.6"/><path d="M16.2 11.8h.8M18 8.8l1.6-1.4M18.2 11.8h2"/></svg>',free:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="2.4"/><path d="M3.9 10.7 9.7 12M20.1 10.7 14.3 12M12 14.4V20.6"/></svg>'};function e_(){O.scenarioGrid.innerHTML="",Va.forEach((i,t)=>{const e=document.createElement("button");e.type="button",e.className="scenario"+(t===C.scenarioIdx?" active":""),e.dataset.id=i.id,e.setAttribute("aria-pressed",t===C.scenarioIdx?"true":"false"),e.innerHTML=`<span class="sc-icon">${El[i.icon]||El.free}</span><span class="sc-copy"><span class="sc-no">TEST ${i.no}</span><span class="sc-name">${i.name}</span><span class="sc-tag">${i.tag} · ${i.sub}</span></span><span class="sc-check"><svg viewBox="0 0 12 12"><path d="M2 6.4 4.8 9 10 3.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"/></svg></span>`,e.addEventListener("click",()=>n_(t)),O.scenarioGrid.appendChild(e)})}function Za(){const i=Va[C.scenarioIdx];i&&(O.scenarioDesc.textContent=i.desc,O.configNote.textContent=i.id==="free"?"FREE DRIVE":"AUTO-RUN TEST",O.ctaSub.textContent=`${i.name.toUpperCase()} · ${i.tag.toUpperCase()}`);for(const t of O.scenarioGrid.children){const e=t.dataset.id===i.id;t.classList.toggle("active",e),t.setAttribute("aria-pressed",e?"true":"false")}}function n_(i){i!==C.scenarioIdx&&(C.scenarioIdx=i,Za())}function i_(){const i=Va[C.scenarioIdx],t=Vg(Xa,i.id);C.scenario=t,C.scenDef=i;const e=En[C.carIdx],n=e.colors[C.paintIdx],s=new ga(e,n.hex,Ye);Ye.add(s.group);const r=new wl({car:s,def:e,x:t.spawn.x,z:t.spawn.z,yaw:t.spawn.yaw,mode:t.auto?"hero-auto":"hero-free",targetSpeed:t.targetSpeed,accelMul:t.accelMul,isHero:!0});r.code=e.code,C.hero=r,C.vehicles=[r];for(const c of t.targets){const l=En.find(d=>d.id===c.defId)||En[1],h=new ga(l,c.color,Ye);Ye.add(h.group);const u=new wl({car:h,def:l,x:c.x,z:c.z,yaw:c.yaw,mode:c.mode==="parked"?"parked":"target",targetSpeed:c.speed||0,accelMul:c.accelMul||1,code:c.code||""});c.delay&&(u._delay=c.delay,u._targetSpeed=c.speed||0,u.autoCut=!0,u.targetSpeed=0),C.vehicles.push(u)}O.hudNo.textContent=i.no,O.hudTitle.textContent=t.impactSign||i.name.toUpperCase(),O.hudSub.textContent=`${i.tag.toUpperCase()} · ${i.sub.toUpperCase()}`;const o=t.hint.split("·"),a=o.shift().trim();O.hudHint.innerHTML=`<span>${a}</span>${o.length?" · "+o.join("·").trim().replace(/·/g," · "):""}`,document.body.dataset.auto=t.auto?"1":"0"}function Ah(){for(const i of[...Be.debris])wh(i.obj);Be.reset();for(const i of C.vehicles)bh(i.car);C.vehicles=[],C.hero=null,C.scenario&&Gg(C.scenario.group),C.scenario=null,C.pendingExplosions=[]}const Tl={wheelFL:"Front-left wheel",wheelFR:"Front-right wheel",wheelRL:"Rear-left wheel",wheelRR:"Rear-right wheel",bumperF:"Front bumper",bumperR:"Rear bumper",mirrorL:"Left mirror",mirrorR:"Right mirror",spoiler:"Spoiler"};function $a(i){C.shake=Math.min(1.8,C.shake+i)}function Lr(){O.impactFlash.classList.add("flash"),clearTimeout($t.flashTimer),$t.flashTimer=setTimeout(()=>O.impactFlash.classList.remove("flash"),110)}function Ka(i,t){O.impactBannerTitle.textContent=i,O.impactBannerForce.textContent=Math.max(0,Math.round(t)),O.impactBanner.classList.add("show"),C.bannerT=3}function Kn(i,t=!1){const e=O.eventLog;C.eventCount===0&&(e.innerHTML=""),C.eventCount++;const n=document.createElement("div");n.className="event-row"+(t?" critical":"");const s=document.createElement("span");s.className="et",s.textContent=Sh(C.runTime);const r=document.createElement("span");for(r.className="el",r.textContent=i.toUpperCase(),n.append(s,r),e.prepend(n);e.children.length>3;)e.lastElementChild.remove()}function Ja(i,t,e,n){i>C.peakForce&&(C.peakForce=i),t>C.peakG&&(C.peakG=t),e>C.peakDelta&&(C.peakDelta=e),C.impactTime<0&&(C.impactTime=C.runTime),C.runTime-C.lastMainLog>.45&&(C.lastMainLog=C.runTime,Kn(`${C.scenDef.name} · ${Math.round(n*3.6)} km/h`,!0))}function ja(){const i=C.hero;if(!i)return;const t=i.car.zones,e=Math.max(t.front,t.rear,t.left,t.right,t.roof,0);C.crush=Math.max(C.crush,e*.72)}function Qa(i,t,e,n,s,r,o,a={}){const c=i.car,l=a.y??.58;c.worldVelocity.x=i.vel.x,c.worldVelocity.z=i.vel.z;const h=c.applyImpact(new D(t,l,e),new D(n,0,s),r,o,a);if(c.pendingDebris.length){for(const u of c.pendingDebris)Be.spawnDebris(u,i.def);c.pendingDebris.length=0}return h}function tc(i,t,e,n,s){if(!i.length)return;const r=Math.hypot(t.vel.x,t.vel.z);let o=!1;for(const c of i)c.type==="shatter"&&(o=!0);let a=!1;for(const c of i)if(c.type==="glass")!o&&!a&&(a=!0,ne.glass(),s&&Kn("Glazing fractured"));else if(c.type==="shatter"){const l=c.position||t.car.group.position.clone().add(new D(0,1,0));Be.glassBurst(l,{x:e*.5,y:.45,z:n*.5},{x:t.vel.x*.55,z:t.vel.z*.55}),a||(a=!0,ne.glass()),s&&Kn("Glass shattered",!0)}else if(c.type==="airbag")ne.crash(.35,"soft"),s&&Kn("Airbags deployed",!0);else if(Tl[c.type]){ne.crash(.5,"steel");const l=t.car.group.position;Be.sparkBurst({x:l.x,y:.5,z:l.z},{x:e,y:.4,z:n},14,5+r*.3),s&&Kn(`${Tl[c.type]} sheared`,!0)}}function Rh(i,t,e,n,s,r,o){const a=r>7,c={x:i,y:t,z:e};if(Be.dust({x:i,y:.1,z:e},{x:-n*r*.25,z:-s*r*.25},Math.round(3+r*.45)),o==="soft"){Be.smokeBurst(c,{x:-n*2,z:-s*2},4,{s0:.4,s1:2,life:1.2,a0:.32,c0:[.45,.45,.47],c1:[.22,.22,.24]});return}Be.sparkBurst(c,{x:n,y:.35,z:s},Math.round(7+r*1.1),4+r*.55),Be.smokeBurst(c,{x:-n*r*.3,z:-s*r*.3},a?12:4,{s0:.5+r*.03,s1:2.6+r*.12,life:1.8+r*.05,c0:[.62,.62,.65],c1:[.24,.24,.27],a0:.42,rise:.35,drag:1.2}),(o==="steel"||a)&&Be.sparkBurst(c,{x:n,y:.6,z:s},Math.round(10+r),5+r*.5),a&&Be.fireFlash({x:i,y:.8,z:e},70+r*18,16)}function s_(i,t,e,n){if(t.explosive){e>1.9&&Ch(t);return}const s=t.matFactor||1,r=t.material||"concrete",o=i.isHero,a=n.nx,c=n.nz,l=n.x,h=n.z,u=Qa(i,l,h,a,c,e,s);tc(u,i,a,c,o),i.mode==="hero-auto"&&e>3.2&&(i.autoCut=!0);const d=nn(e/19,.12,1.25),p=C.hero?Math.hypot(C.hero.pos.x-l,C.hero.pos.z-h)<30:!1;if((o||p)&&Rh(l,.55,h,a,c,e,r),(o||e>6)&&ne.crash(d*(r==="soft"?.55:1),r),o){const _=e*(1+(r==="soft"?.05:.12)),m=.085/Math.pow(Math.max(.3,s),.55)*(r==="soft"?2.6:1),f=i.mass*_/m/1e3,w=f*1e3/(i.mass*9.81),y=e*3.6*(r==="soft"?.7:1.02);Ja(f,w,y,e),e>3.5&&($a(nn(e*.035*(r==="soft"?.45:1),.08,.95)),e>5.5&&(Ka(`${C.scenario.impactSign} · ${Math.round(e*3.6)} KM/H`,f),e>9&&Lr()))}}function r_(i,t,e){const n=e.speed,s=.8,r=e.x,o=e.z,a=e.nx,c=e.nz,l=i.isHero||t.isHero,h=C.hero;for(const[d,p,g]of[[i,a,c],[t,-a,-c]]){const _=Qa(d,r,o,p,g,n,s,{y:.56});tc(_,d,p,g,d.isHero),d.mode==="target"&&(d.autoCut=!0),d.mode==="hero-auto"&&n>3.2&&(d.autoCut=!0)}const u=h?Math.hypot(h.pos.x-r,h.pos.z-o)<30:!1;if((l||u)&&(Rh(r,.58,o,a,.35,n,"concrete"),ne.crash(nn(n/18,.2,1.2)*.9,"car")),l){const d=n*1.2,g=h.mass*d/.1/1e3,_=g*1e3/(h.mass*9.81);Ja(g,_,n*3.6*.95,n),n>3&&($a(nn(n*.04,.1,1)),n>5&&(Ka(`VEHICLE COLLISION · ${Math.round(n*3.6)} KM/H`,g),n>8&&Lr()),C.runTime-C.lastMainLog>.3&&(C.lastMainLog=C.runTime,Kn(`Vehicle collision · ${Math.round(n*3.6)} km/h`,!0)))}}function Ch(i,t,e=!1){if(!i.alive)return;i.alive=!1,i.mesh?.parent&&i.mesh.parent.remove(i.mesh);const n=i.x,s=i.z;Be.explosion({x:n,y:.45,z:s},1.15),ne.explosion(),C.barrelCount++,Lr();const r=C.hero;r&&$a(nn(1.1-Math.hypot(r.pos.x-n,r.pos.z-s)/26,.15,1));for(const o of C.vehicles){const a=o.pos.x-n,c=o.pos.z-s,l=Math.hypot(a,c);if(l>5.4)continue;const h=1-l/5.4,u=l>.01?-a/l:1,d=l>.01?-c/l:0,p=-u,g=-d,_=e?6+h*8:4+h*12,m=Qa(o,o.pos.x+u*1.7,o.pos.z+d*1.7,p,g,_,.5,{y:.62});if(tc(m,o,p,g,o.isHero),o.vel.x+=p*h*8.5,o.vel.z+=g*h*8.5,o.omega+=(Math.random()-.5)*h*2.2,o.mode!=="parked"&&(o.autoCut=!0),o.isHero){const f=_*1.15,w=o.mass*f/.11/1e3;Ja(w,w*1e3/(o.mass*9.81),_*3.6,_),e||Ka(`BARREL DETONATION · ${Math.round(h*100)}% BLAST`,w)}}r&&Kn(e?"Secondary barrel detonated":"Flammable barrel detonated",!0);for(const o of C.scenario.obstacles)o===i||!o.explosive||!o.alive||Math.hypot(o.x-n,o.z-s)<6.5&&!C.pendingExplosions.some(a=>a.ob===o)&&C.pendingExplosions.push({t:C.simTime+.24+Math.random()*.16,ob:o})}function o_(){if(!C.pendingExplosions.length)return;const i=C.pendingExplosions.filter(t=>C.simTime>=t.t);if(i.length){C.pendingExplosions=C.pendingExplosions.filter(t=>C.simTime<t.t);for(const t of i)Ch(t.ob,null,!0)}}const a_={onStaticHit:s_,onCarHit:r_};function c_(){const e="http://www.w3.org/2000/svg",n=document.createDocumentFragment(),s=(r,o)=>{const a=r*Math.PI/180;return[150+Math.cos(a)*o,149.6+Math.sin(a)*o]};for(let r=0;r<=xa;r+=10){const a=165+r/xa*210,c=r%40===0,[l,h]=s(a,c?102:106),[u,d]=s(a,112),p=document.createElementNS(e,"line");if(p.setAttribute("x1",l.toFixed(2)),p.setAttribute("y1",h.toFixed(2)),p.setAttribute("x2",u.toFixed(2)),p.setAttribute("y2",d.toFixed(2)),p.setAttribute("class","gauge-tick"+(c?" major":"")),n.appendChild(p),c){const[g,_]=s(a,85),m=document.createElementNS(e,"text");m.setAttribute("x",g.toFixed(2)),m.setAttribute("y",(_+3).toFixed(2)),m.setAttribute("class","gauge-label"),m.textContent=r,n.appendChild(m)}}O.gaugeTicks.appendChild(n)}function Le(i,t,e){const n=i.id;$t.cached[n]!==t&&($t.cached[n]=t,i.textContent=t)}function l_(i){return i>=68?"#ff4438":i>=34?"#ffb400":"#ff8a3d"}function Ph(){$t.cached={},C.eventCount=0,O.eventLog.innerHTML='<div class="event-empty">AWAITING IMPACT EVENT…</div>',O.impactBanner.classList.remove("show"),C.bannerT=0,O.nitroTag.classList.remove("show"),O.gaugeArc.style.strokeDasharray="0 999";for(const i of[O.zoneFront,O.zoneRear,O.zoneLeft,O.zoneRight,O.zoneRoof])i.style.fill="rgba(255, 90, 31, 0.02)",i.style.stroke="rgba(255, 255, 255, 0.07)";Le(O.damageValue,"0"),Le(O.integrityValue,"100%"),O.damageStatus.textContent="INTACT",O.damageStatus.className="status-ok";for(const i of[O.zoneBarFront,O.zoneBarRear,O.zoneBarLeft,O.zoneBarRight])i.style.width="0%";Le(O.speedValue,"0"),Le(O.peakForce,"0"),Le(O.peakG,"0.0"),Le(O.peakDelta,"0"),Le(O.crushDepth,"0"),Le(O.hudTime,"00:00.00")}function Lh(i){const t=C.hero;if(!t)return;const e=t.car,n=Math.abs(t.forwardSpeed)*3.6;Le(O.speedValue,String(Math.round(n)));const s=nn(n/xa,0,1);O.gaugeArc.style.strokeDasharray=`${(s*jg).toFixed(1)} 999`,Le(O.gearLabel,t.forwardSpeed<-.4?"R":"D");const r=t.mode==="hero-free"?t.nitroActive?"NITRO":t.offroad?"OFF-ROAD":"FREE ROAM":"AUTO RUN";if(Le(O.driveMode,r),Le(O.powerReadout,`PWR ${Math.round((t.throttle||0)*100)}%`),O.nitroTag.classList.toggle("show",!!t.nitroActive),$t.telemetryAcc+=i,$t.telemetryAcc<.06)return;$t.telemetryAcc=0,Le(O.hudTime,Sh(C.runTime)),ja(),Le(O.peakForce,String(Math.round(C.peakForce))),Le(O.peakG,C.peakG.toFixed(1)),Le(O.peakDelta,String(Math.round(C.peakDelta))),Le(O.crushDepth,String(Math.round(C.crush)));const o=e.damage;Le(O.damageValue,String(o)),Le(O.integrityValue,`${Math.max(0,100-o)}%`);let a="INTACT",c="status-ok";o>=80?(a="TOTALED",c="status-danger"):o>=55?(a="CRITICAL",c="status-danger"):o>=25?(a="DAMAGED",c="status-warn"):o>=7&&(a="STRESSED",c="status-warn"),$t.cached.dmgStatus!==a&&($t.cached.dmgStatus=a,O.damageStatus.textContent=a,O.damageStatus.className=c);const l=e.zones;[[O.zoneBarFront,l.front],[O.zoneBarRear,l.rear],[O.zoneBarLeft,l.left],[O.zoneBarRight,l.right]].forEach(([d,p])=>{const g=nn(p,0,100);d.style.width=g.toFixed(0)+"%",d.style.background=l_(g)});const u=[[O.zoneFront,l.front],[O.zoneRear,l.rear],[O.zoneLeft,l.left],[O.zoneRight,l.right],[O.zoneRoof,l.roof]];for(const[d,p]of u){const g=nn(p/100,0,1);d.style.fill=`rgba(255, 90, 31, ${(.03+g*.6).toFixed(3)})`,d.style.stroke=g>.2?`rgba(255, 142, 84, ${(.25+g*.65).toFixed(3)})`:"rgba(255, 255, 255, 0.07)",d.style.strokeWidth=g>.2?"1.1":"0.8"}}function Ih(i){C.bannerT>0&&(C.bannerT-=i,C.bannerT<=0&&O.impactBanner.classList.remove("show"))}function h_(i){return i<3?{letter:"D",cls:"grade-d",label:"NO SIGNIFICANT DAMAGE",sub:"Clean sheet. Take it back out and hit something properly."}:i>=72?{letter:"A",cls:"grade-a",label:"CATASTROPHIC DEFORMATION",sub:"The structure absorbed everything it had. There is nothing left to give."}:i>=46?{letter:"B",cls:"grade-b",label:"SEVERE DEFORMATION",sub:"The crumple zone did its job. The panels will never buff out."}:i>=22?{letter:"C",cls:"grade-c",label:"MODERATE DAMAGE",sub:"Bruised, bent and technically drivable — in a straight line."}:{letter:"D",cls:"grade-d",label:"LIGHT DAMAGE",sub:"A love tap by Crash Lab standards. The barrier barely felt it."}}function u_(i,t,e,n,s,r){const o=i.car,a=[];if(o.damage<3&&C.peakForce<1)a.push("No impact registered — the specimen came back without a scratch. Line up the target and try again.");else{const l=o.damage>=72?"The body shell is folded past the firewall line.":o.damage>=46?"The crumple zone is heavily compressed.":"Damage is localised around the impact point.";a.push(`Peak load reached ${Math.round(C.peakForce)} kN (${C.peakG.toFixed(1)} g) with ${Math.round(C.crush)} cm of crush depth. ${l}`)}const c=[];return e&&c.push("airbags fired"),s>0?c.push(`${s} pane${s>1?"s":""} shattered`):r>0&&c.push(`glazing cracked in ${r} place${r>1?"s":""}`),n>0&&c.push(`${n} part${n>1?"s":""} tore loose`),C.fireSeen&&c.push("the engine bay caught fire"),C.barrelCount>0&&c.push(`${C.barrelCount} fuel barrel${C.barrelCount>1?"s":""} detonated`),c.length&&a.push(c[0].charAt(0).toUpperCase()+c.slice(0,2).join(", ").slice(1)+(c.length>2?`, and ${c[c.length-1]}.`:".")),a.join(" ")}function Ji(){if(C.screen!=="running")return;const i=C.hero;if(!i)return;const t=i.car;ja(),C.screen="result",C.resultT=0,C.resultStartAngle=Math.atan2(Et.actualPos.x-i.pos.x,Et.actualPos.z-i.pos.z),Hn(),ne.setScreech(0),ne.updateEngine(0,0,!1);const e=t.glassPanes,n=e.filter(u=>u.shattered).length,s=e.filter(u=>!u.shattered&&u.impacts.length>0).length,r=!!t.airbagsDeployed,o=t.detachedCount,a=i.def,c=C.scenDef,l=h_(t.damage);O.resultCode.textContent=`// ${c.no} · ${c.name.toUpperCase()}`,O.resultCar.textContent=`${a.name} · ${a.colors[C.paintIdx].name.toUpperCase()}`,O.gradeLetter.textContent=l.letter,O.gradeLetter.className="grade "+l.cls,O.gradeLabel.textContent=l.label,O.gradeSub.textContent=l.sub,O.resDamage.textContent=String(t.damage),O.resForce.textContent=String(Math.round(C.peakForce)),O.resG.textContent=C.peakG.toFixed(1),O.resDelta.textContent=String(Math.round(C.peakDelta)),O.resCrush.textContent=String(Math.round(C.crush)),O.resAirbags.textContent=r?"DEPLOYED":"STOWED",O.resParts.textContent=String(o),O.resGlass.textContent=n>0?"SHATTERED":s>0?"CRACKED":"INTACT";const h=C.peakG>=40?"CRITICAL":C.peakG>=24?"HIGH":C.peakG>=12?"MODERATE":"LOW";O.resOccupant.textContent=h,O.resultNote.textContent=u_(i,l,r,o,n,s),O.result.classList.remove("is-hidden"),O.result.setAttribute("aria-hidden","false"),O.telemetryState.textContent="COMPLETE",O.telemetryState.className="status-ok",O.hudState.textContent=C.impactTime>=0?"COMPLETE":"NO IMPACT",Kn("Test complete",!1),ne.beep(520,.16,.07)}const Al=.82;new D;function ec(i,t=1600){O.toast.textContent=i,O.toast.classList.add("show"),clearTimeout($t.toastTimer),$t.toastTimer=setTimeout(()=>O.toast.classList.remove("show"),t)}function Hn(){const i=Ga&&C.screen==="running";if(O.touch.classList.toggle("is-active",i),O.touch.classList.toggle("is-hidden",!i),O.touch.setAttribute("aria-hidden",i?"false":"true"),!i){for(const t of Object.keys(C.touch))C.touch[t]=!1;for(const t of O.touch.querySelectorAll(".is-down"))t.classList.remove("is-down")}}function Tn(i,t){i.classList.toggle("is-hidden",!t),i.setAttribute("aria-hidden",t?"false":"true")}function d_(){clearTimeout($t.showroomTimer),O.showroom.classList.add("leaving"),O.showroom.setAttribute("aria-hidden","true"),$t.showroomTimer=setTimeout(()=>{C.screen!=="showroom"&&O.showroom.classList.add("is-hidden")},430)}function f_(){clearTimeout($t.showroomTimer),O.showroom.classList.remove("is-hidden","leaving"),O.showroom.setAttribute("aria-hidden","false")}function Rl(i){const t=!!C.scenario?.auto,e=C.scenDef,n=t?["HOLD ON","ENGINE READY","BRACE FOR IMPACT"]:["HOLD ON","ENGINE READY","FIND THE THROTTLE"];i>=3?(O.countdownKicker.textContent=t?"AUTO RUN · LIVE":"FREE ROAM · LIVE",O.countdownNum.textContent="GO",O.countdownNum.classList.add("go"),O.countdownText.textContent=t?"AUTO THROTTLE ENGAGED":"YOU HAVE THE WHEEL"):(O.countdownKicker.textContent=`${e.no} · ${e.name.toUpperCase()} · ${t?"AUTO RUN":"FREE ROAM"}`,O.countdownNum.textContent=String(3-i),O.countdownNum.classList.remove("go"),O.countdownText.textContent=n[i]),O.countdownNum.style.animation="none",O.countdownNum.offsetWidth,O.countdownNum.style.animation="",ne.beep(i>=3?880:440,i>=3?.3:.13,.085)}function _i(){ne.init(),clearTimeout($t.flashTimer),O.impactFlash.classList.remove("flash"),$t.helpOpen&&($t.helpOpen=!1,Tn(O.help,!1)),$t.helpResume=null,Ah(),Wa.setShowroom(!1),Re&&(Re.group.visible=!1),i_(),C.screen="countdown",C.countdownT=0,C.countdownStep=-1,C.goT=-1,C.runTime=0,C.simTime=0,C.impactTime=-1,C.lastMainLog=-9,C.peakForce=0,C.peakG=0,C.peakDelta=0,C.crush=0,C.barrelCount=0,C.fireSeen=!1,C.shake=0,C.bannerT=0,C.pausedFrom=null,C.pendingExplosions=[],Et.mode=0,Et.cineInit=!1,O.camLabel.textContent=bs[Et.mode];const i=C.hero,t=i.forward(),e=i.right();Et.chasePos.set(i.pos.x-t.x*7.6,2.9,i.pos.z-t.z*7.6),Et.chaseLook.set(i.pos.x+t.x*2,.95,i.pos.z+t.z*2),Et.cinePos.copy(Et.chasePos),Et.cineLook.copy(Et.chaseLook),Et.introPos.set(i.pos.x+t.x*4.9+e.x*3.25,1.52,i.pos.z+t.z*4.9+e.z*3.25),Et.introLook.set(i.pos.x+t.x*.75,.82,i.pos.z+t.z*.75),Et.actualPos.copy(Et.introPos),Et.actualLook.copy(Et.introLook),Et.fov=41,d_(),Tn(O.result,!1),Tn(O.pause,!1),O.hud.classList.remove("is-hidden"),O.hud.setAttribute("aria-hidden","false"),O.slowBtn.classList.toggle("is-on",C.slowmo),O.hudState.textContent="STANDBY",O.telemetryState.textContent="STANDBY",O.telemetryState.className="",Ph(),C.eventCount=0,O.eventLog.innerHTML='<div class="event-empty">AWAITING IMPACT EVENT…</div>',O.countdown.classList.remove("is-hidden"),O.countdown.setAttribute("aria-hidden","false"),Hn(),document.activeElement?.blur&&document.activeElement.blur(),Lh(0)}function p_(i){C.countdownT+=i;const t=Math.min(2,Math.floor(C.countdownT/Al));t!==C.countdownStep&&(C.countdownStep=t,Rl(t)),C.countdownT>=Al*3&&(Rl(3),m_())}function m_(){C.screen="running",C.goT=0,C.runTime=0,C.simTime=0,C.lastMainLog=-9,O.hudState.textContent="LIVE",O.telemetryState.textContent="LIVE",O.telemetryState.className="status-ok",Hn(),Lr()}function Us(){if(!$t.helpOpen&&!(C.screen!=="running"&&C.screen!=="countdown")){C.pausedFrom=C.screen,C.screen="paused",Tn(O.pause,!0),Hn();for(const i of Object.keys(C.touch))C.touch[i]=!1;C.keys.clear(),ne.setScreech(0),ne.updateEngine(0,0,!1)}}function Es(){C.screen==="paused"&&($t.helpOpen||(C.screen=C.pausedFrom||"running",C.pausedFrom=null,Tn(O.pause,!1),Hn(),C.screen==="running"&&O.slowBtn.classList.toggle("is-on",C.slowmo)))}function Ir(){Ah(),C.screen="showroom",C.pausedFrom=null,C.pendingExplosions=[],C.runTime=0,C.impactTime=-1,C.shake=0,document.body.dataset.auto="0",Wa.setShowroom(!0),Re||qa(),Re.group.visible=!0,Tn(O.result,!1),Tn(O.pause,!1),Tn(O.help,!1),$t.helpOpen=!1,$t.helpResume=null,O.hud.classList.add("is-hidden"),O.hud.setAttribute("aria-hidden","true"),O.countdown.classList.add("is-hidden"),O.impactBanner.classList.remove("show"),Hn(),f_(),ne.setScreech(0),ne.updateEngine(0,0,!1),C.keys.clear(),ge.idle=0,Ya(),Za()}function nc(){C.slowmo=!C.slowmo,O.slowBtn.classList.toggle("is-on",C.slowmo),ec(C.slowmo?"SLOW MOTION · 30% SPEED":"SLOW MOTION OFF"),ne.beep(C.slowmo?300:520,.09,.05)}function ic(){C.screen==="running"&&(Et.mode=(Et.mode+1)%bs.length,O.camLabel.textContent=bs[Et.mode],Et.cineInit=!1,ec(`CAMERA · ${bs[Et.mode]}`),ne.beep(620,.06,.05))}function Dh(){ne.init();const i=!ne.muted;ne.setMuted(i);try{localStorage.setItem("crashlab-muted",i?"1":"0")}catch{}O.soundBtn.classList.toggle("is-off",i),ec(i?"AUDIO MUTED":"AUDIO ON")}function va(){$t.helpOpen||($t.helpOpen=!0,Tn(O.help,!0),(C.screen==="running"||C.screen==="countdown")&&($t.helpResume=C.screen,C.pausedFrom=C.screen,C.screen="paused",Hn(),C.keys.clear(),ne.setScreech(0),ne.updateEngine(0,0,!1)))}function $n(){if($t.helpOpen&&($t.helpOpen=!1,Tn(O.help,!1),$t.helpResume)){const i=$t.helpResume;$t.helpResume=null,C.screen==="paused"&&(C.screen=i,C.pausedFrom=null,Hn())}}function g_(i){const t=C.keys,e=C.touch,n=t.has("KeyA")||t.has("ArrowLeft")||e.left,s=t.has("KeyD")||t.has("ArrowRight")||e.right,r=t.has("KeyW")||t.has("ArrowUp")||e.gas,o=t.has("KeyS")||t.has("ArrowDown")||e.brake,a=t.has("Space")||e.handbrake,c=t.has("ShiftLeft")||t.has("ShiftRight")||e.nitro;i.input.steer=(s?1:0)-(n?1:0),i.mode==="hero-free"?(i.input.throttle=r?1:0,i.input.brake=o?1:0,i.input.handbrake=a?1:0,i.input.nitro=!!c):(i.input.throttle=0,i.input.brake=0,i.input.handbrake=0,i.input.nitro=!1)}window.addEventListener("keydown",i=>{const t=i.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")return;const e=i.code,n=i.key.toLowerCase();if(C.screen==="running"&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)&&i.preventDefault(),!i.repeat){if(C.keys.add(e),ne.init(),e==="KeyM"){Dh();return}if(e==="Escape"){$t.helpOpen?$n():C.screen==="paused"?Es():C.screen==="running"||C.screen==="countdown"?Us():C.screen==="result"&&Ir();return}if(n==="p"||n==="P"){C.screen==="running"||C.screen==="countdown"?Us():C.screen==="paused"&&Es();return}if(n==="?"||n==="/"&&i.shiftKey){$t.helpOpen?$n():va();return}if(e==="KeyH"){$t.helpOpen?$n():va();return}if(e==="KeyC"){ic();return}if(e==="KeyT"){C.screen==="running"&&nc();return}if(e==="KeyR"){(C.screen==="running"||C.screen==="paused"||C.screen==="result"||C.screen==="countdown")&&($t.helpOpen&&$n(),_i());return}if(e==="KeyE"||e==="Enter"){if($t.helpOpen){$n();return}if(C.screen==="showroom"&&e==="Enter"){_i();return}if(C.screen==="paused"&&e==="Enter"){Es();return}if(C.screen==="result"&&e==="Enter"){_i();return}if(C.screen==="running"&&e==="KeyE"){Ji();return}}}});window.addEventListener("keyup",i=>{C.keys.delete(i.code)});window.addEventListener("blur",()=>{C.keys.clear();for(const i of Object.keys(C.touch))C.touch[i]=!1;for(const i of O.touch.querySelectorAll(".is-down"))i.classList.remove("is-down")});document.addEventListener("visibilitychange",()=>{document.hidden&&Us()});for(const i of O.touch.querySelectorAll(".touch-btn")){const t=i.dataset.action,e=s=>{s.preventDefault(),ne.init(),i.classList.add("is-down"),C.touch[t]=!0;try{i.setPointerCapture(s.pointerId)}catch{}},n=s=>{s?.preventDefault?.(),i.classList.remove("is-down"),C.touch[t]=!1};i.addEventListener("pointerdown",e),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("lostpointercapture",n),i.addEventListener("contextmenu",s=>s.preventDefault())}O.canvas.addEventListener("pointerdown",i=>{if(ne.init(),C.screen==="showroom"){ge.dragging=!0,ge.lastX=i.clientX,ge.idle=0;try{O.canvas.setPointerCapture(i.pointerId)}catch{}}});window.addEventListener("pointermove",i=>{if(!ge.dragging)return;const t=i.clientX-ge.lastX;ge.lastX=i.clientX,ge.angle+=t*.0072,ge.target=ge.angle,ge.idle=0,Re&&(Re.group.rotation.y=ge.angle)});const Uh=()=>{ge.dragging=!1};window.addEventListener("pointerup",Uh);window.addEventListener("pointercancel",Uh);window.addEventListener("pointerdown",i=>{ne.init(),i.target?.closest?.("button")&&!i.target.closest("#touch")&&ne.click()},!0);O.prevCar.addEventListener("click",()=>Th(-1));O.nextCar.addEventListener("click",()=>Th(1));O.startBtn.addEventListener("click",()=>_i());O.soundBtn.addEventListener("click",()=>Dh());O.helpBtn.addEventListener("click",()=>{$t.helpOpen?$n():va()});O.helpCloseBtn.addEventListener("click",()=>$n());O.slowBtn.addEventListener("click",()=>nc());O.camBtn.addEventListener("click",()=>ic());O.endBtn.addEventListener("click",()=>Ji());O.pauseBtn.addEventListener("click",()=>Us());O.resumeBtn.addEventListener("click",()=>Es());O.restartBtn.addEventListener("click",()=>_i());O.quitBtn.addEventListener("click",()=>Ir());O.againBtn.addEventListener("click",()=>_i());O.labBtn.addEventListener("click",()=>Ir());O.help.addEventListener("pointerdown",i=>{i.target===O.help&&$n()});function Cl(i,t){const e=C.hero;if(!e)return null;const n=e.pos.x,s=e.pos.z,r=e.forward(),o=e.right(),a=Math.min(70,Math.abs(e.forwardSpeed)),c=C.scenario,l=C.simTime;if(Et.mode===0){const d=6.9+a*.085,p=2.7+a*.018;return _v1.set(n-r.x*d,p,s-r.z*d),_v2.set(n+r.x*(1.6+a*.1),.9+(e.car.bounce||0)*.5,s+r.z*(1.6+a*.1)),Et.chasePos.lerp(_v1,1-Math.exp(-4*i)),Et.chaseLook.lerp(_v2,1-Math.exp(-7*i)),{pos:Et.chasePos,look:Et.chaseLook,fov:46+Math.min(10,a*.16)}}if(Et.mode===1){if(!c.auto)return _v1.set(n-r.x*4.2-o.x*6.6,2.35,s-r.z*4.2-o.z*6.6),_v2.set(n+r.x*1.2,.88,s+r.z*1.2),Et.cineInit||(Et.cinePos.copy(_v1),Et.cineLook.copy(_v2),Et.cineInit=!0),Et.cinePos.lerp(_v1,1-Math.exp(-2.7*i)),Et.cineLook.lerp(_v2,1-Math.exp(-5.5*i)),{pos:Et.cinePos,look:Et.cineLook,fov:44};const d=c.cineCam,p=c.cineLook;return _v1.set(d.x+Math.sin(l*.23+.6)*.35,d.y+Math.sin(l*.41+1.1)*.12,d.z+Math.cos(l*.19)*.25),_v2.set(p.x,p.y,p.z),{pos:_v1,look:_v2,fov:39}}const h=e.def.hood[0]+.16,u=e.car.loft.sample(h).yTop;return e.car.group.updateMatrixWorld(!0),_v1.set(0,u+.3,h).applyMatrix4(e.car.group.matrixWorld),_v2.set(0,u+.16,h+12).applyMatrix4(e.car.group.matrixWorld),{pos:_v1,look:_v2,fov:62+Math.min(9,a*.12)}}const Gi=new D,Wi=new D;function __(i){let t=Gi,e=Wi,n=Et.fov;const s=C.screen;if(s==="showroom"){const a=Qe.aspect>1.15,c=Qe.aspect<.82;_v1.set(a?6.3:c?3.1:5,a?2.55:2.9,a?8.15:c?11.5:9),_v2.set(a?-2.85:0,a?.76:c?.42:.75,a?-.75:0);const l=1-Math.exp(-3.5*i);Et.actualPos.lerp(_v1,l),Et.actualLook.lerp(_v2,l),Et.fov=_r(Et.fov,35,3.5,i),t=Et.actualPos,e=Et.actualLook,n=Et.fov}else if(s==="countdown"){const a=Cl(i);if(a){const c=Jg(nn(C.countdownT/2.25,0,1));Et.actualPos.lerpVectors(Et.introPos,a.pos,c),Et.actualLook.lerpVectors(Et.introLook,a.look,c),Et.fov=Kg(41,a.fov,c)}t=Et.actualPos,e=Et.actualLook,n=Et.fov}else if(s==="running"){const a=Cl(i);a&&(Et.actualPos.copy(a.pos),Et.actualLook.copy(a.look),Et.fov=_r(Et.fov,a.fov,3,i)),t=Et.actualPos,e=Et.actualLook,n=Et.fov}else if(s==="result"){C.resultT+=i;const a=C.hero;if(a){const c=C.resultStartAngle+.25+C.resultT*.14,l=7.6-Math.min(1.7,C.resultT*.1);_v1.set(a.pos.x+Math.sin(c)*l,2.6+Math.sin(C.resultT*.23)*.25,a.pos.z+Math.cos(c)*l),_v2.set(a.pos.x+Math.sin(a.yaw)*.5,.78,a.pos.z+Math.cos(a.yaw)*.5),Et.actualPos.lerp(_v1,1-Math.exp(-1.5*i)),Et.actualLook.lerp(_v2,1-Math.exp(-2.4*i)),Et.fov=_r(Et.fov,40,1.5,i)}t=Et.actualPos,e=Et.actualLook,n=Et.fov}else t=Et.actualPos,e=Et.actualLook,n=Et.fov;C.shake*=Math.exp(-4.2*i),C.shake<.002&&(C.shake=0);const r=s==="showroom"||s==="paused"||s==="countdown"?0:C.shake,o=C.elapsed;Gi.copy(t),Wi.copy(e),r>.001&&(Gi.x+=(Math.sin(o*49)+Math.sin(o*83)*.5)*r*.1,Gi.y+=(Math.sin(o*61+1)+Math.sin(o*97)*.5)*r*.085,Gi.z+=Math.sin(o*71+2)*r*.07,Wi.x+=Math.sin(o*57+.7)*r*.14,Wi.y+=Math.sin(o*67+2)*r*.12,Wi.z+=Math.sin(o*53+1)*r*.1),Qe.position.copy(Gi),Qe.lookAt(Wi),Math.abs(Qe.fov-n)>.01&&(Qe.fov=n,Qe.updateProjectionMatrix()),Be.setViewport(sn.domElement.height,Qe.fov)}function x_(){const i=.3+.28*Math.max(0,Math.sin(C.countdownT*11));ne.updateEngine(0,i,!0,1),ne.setScreech(0)}function v_(i){const t=C.hero;if(!t)return;C.goT>=0&&(C.goT+=i,C.goT>.74&&(O.countdown.classList.add("is-hidden"),O.countdown.setAttribute("aria-hidden","true"),C.goT=-1)),Ih(i);const e=i*(C.slowmo?.3:1);g_(t);for(const a of C.vehicles)a._delay!==void 0&&(C.runTime>=a._delay?(a._delay=void 0,a.targetSpeed=a._targetSpeed,a.autoCut=!1):(a.autoCut=!0,a.targetSpeed=0));const n=Math.max(1,Math.ceil(e/.0175)),s=e/n;for(let a=0;a<n;a++)Yg(C.vehicles,C.scenario.obstacles,s,C.simTime,a_);C.simTime+=e,C.runTime+=e,o_();for(const a of C.vehicles)a.car.worldVelocity.x=a.vel.x,a.car.worldVelocity.z=a.vel.z,yh(a,e);Be.update(e,C.simTime,C.vehicles),t.car.zones.front>82&&(C.fireSeen=!0),ja();const r=C.scenario.auto,o=Math.abs(t.forwardSpeed);if(r){if(C.impactTime>=0){const a=C.runTime-C.impactTime;if(a>2.7&&o<1.6||a>4.9||C.runTime>26){Ji();return}}else if(C.runTime>5&&o<.55){Ji();return}else if(C.runTime>21){Ji();return}}}function M_(i){const t=i*.55;for(const e of C.vehicles)yh(e,t);Be.update(t,C.elapsed,C.vehicles),Ih(i)}function y_(i){if($t.audioAcc+=i,$t.audioAcc<.08)return;$t.audioAcc=0;const t=C.hero;if(C.screen==="running"&&t){const e=1-Math.min(.5,t.car.damage/200);ne.updateEngine(t.forwardSpeed,t.throttle,!0,e);const n=t.slip*(t.offroad?.3:1)+(t.handbrake>.5&&Math.abs(t.forwardSpeed)>3?5:0);ne.setScreech(n)}else C.screen==="countdown"?x_():(ne.updateEngine(0,0,!1),ne.setScreech(0))}function Nh(){const i=new Date,t=i.getHours()*3600+i.getMinutes()*60+i.getSeconds();t!==$t.lastClockSec&&($t.lastClockSec=t,O.clock.textContent=`${Qn(i.getHours())}:${Qn(i.getMinutes())}:${Qn(i.getSeconds())}`)}function S_(i){ge.dragging||(ge.idle+=i,ge.idle>2.6&&(ge.target+=i*.16)),ge.angle=_r(ge.angle,ge.target,7,i),Re&&(Re.group.rotation.y=ge.angle)}function w_(i){C.elapsed+=i,Nh(),C.screen==="showroom"?S_(i):C.screen==="countdown"?p_(i):C.screen==="running"?v_(i):C.screen==="result"&&M_(i),__(i),y_(i),C.hero&&Lh(i)}let Pl=performance.now();function Fh(i){requestAnimationFrame(Fh);let t=(i-Pl)/1e3;Pl=i,t>0||(t=1/60),t>.05&&(t=.05),w_(t),sn.render(Ye,Qe)}function sc(){const i=innerWidth,t=innerHeight;sn.setPixelRatio(Math.min(window.devicePixelRatio||1,Ga?1.6:2)),sn.setSize(i,t,!1),Qe.aspect=i/Math.max(1,t),Qe.updateProjectionMatrix(),Be.setViewport(sn.domElement.height,Qe.fov)}window.addEventListener("resize",sc);window.addEventListener("orientationchange",()=>setTimeout(sc,150));function b_(){c_(),e_(),Za(),Ya(),qa(!0),Ph(),Wa.setShowroom(!0),O.soundBtn.classList.toggle("is-off",ne.muted),O.slowBtn.classList.toggle("is-on",C.slowmo),O.camLabel.textContent=bs[0],document.body.dataset.auto="0",Hn(),sc(),Nh(),requestAnimationFrame(Fh)}window.__crashlab={state:C,cam:Et,show:ge,startTest:_i,finishTest:Ji,pauseTest:Us,resumeTest:Es,backToLab:Ir,toggleSlow:nc,cycleCamera:ic,get hero(){return C.hero}};b_();
