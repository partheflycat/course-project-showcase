import{c as oa,N as jt,S as Tn,C as nt,F as go,V as ke,R as aa,a as Mt,w as Li,M as Kt,W as $i,b as Mn,d as ht,L as on,H as Zt,U as cn,D as Gt,B as wt,e as xn,f as vt,p as sa,E as ca,g as ct,P as Dn,A as la,h as ui,i as At,j as ti,k as Ki,l as Nn,m as On,n as vo,o as fa,q as pn,r as ni,s as ua,t as da,u as Cn,O as pa,v as ha,x as ma,y as _a,z as ga,G as va,I as Ea,J as Sa,K as Ta,Q as Ma,T as xa,X as Aa,Y as Ra,Z as ba,_ as Ca,$ as Eo,a0 as So,a1 as ii,a2 as Qn,a3 as Ot,a4 as Pn,a5 as To,a6 as an,a7 as wa,a8 as Pa,a9 as La,aa as ya,ab as Mo,ac as Da,ad as Ua,ae as Ia,af as xo,ag as tt,ah as Na,ai as Oa,aj as Fa,ak as ln,al as si,am as $t,an as xt,ao as Ao,ap as sn,aq as Xt,ar as ri,as as Ro,at as bo,au as Co,av as wo,aw as Ba,ax as Ha,ay as Ga,az as ka,aA as Po,aB as kt,aC as Va,aD as za,aE as Ln,aF as Lo,aG as hn,aH as yo,aI as Do,aJ as di,aK as pi,aL as hi,aM as mi,aN as ft,aO as Qi,aP as Ji,aQ as er,aR as tr,aS as nr,aT as ir,aU as rr,aV as or,aW as ar,aX as sr,aY as cr,aZ as lr,a_ as fr,a$ as ur,b0 as dr,b1 as pr,b2 as hr,b3 as mr,b4 as _r,b5 as gr,b6 as vr,b7 as Er,b8 as Sr,b9 as Tr,ba as Mr,bb as xr,bc as Ar,bd as Rr,be as yi,bf as Di,bg as Ui,bh as Ii,bi as Ni,bj as Oi,bk as Fi,bl as Wa,bm as br,bn as Xa,bo as Jn,bp as Ka,bq as Cr,br as wr,bs as Pr,bt as Bi,bu as Hi,bv as Ya,bw as Uo,bx as qa,by as ci,bz as Za,bA as ja,bB as Io,bC as Yi,bD as Lr,bE as No,bF as yr,bG as Oo,bH as Fn,bI as An,bJ as Fo,bK as mn,bL as $a,bM as Qa,bN as Ja,bO as Dr,bP as Ct,bQ as es,bR as ts,bS as ns,bT as is,bU as rs,bV as os,bW as as,bX as ss,bY as cs,bZ as ls,b_ as fs,b$ as Gi,c0 as us,c1 as ds,c2 as ps,c3 as hs,c4 as ms,c5 as _s,c6 as gs,c7 as En,c8 as _n,c9 as oi,ca as Ur,cb as vs,cc as Bo,cd as Es,ce as ai,cf as Ho,cg as Go,ch as qi,ci as Ss,cj as Ts,ck as ki,cl as ko,cm as Ms,cn as Un,co as Vo,cp as Vt,cq as xs,cr as As,cs as Rs,ct as bs,cu as Cs,cv as ws,cw as Ps,cx as _i,cy as Ls,cz as ys,cA as Ds,cB as Us,cC as Is,cD as Ns,cE as Os,cF as gi,cG as Fs,cH as Bs,cI as Hs,cJ as Gs,cK as zo,cL as ks,cM as Ir,cN as Nr,cO as Or,cP as Vs,cQ as zs,cR as Ws,cS as Xs,cT as Ks,cU as Fr}from"./geometry-DcOUJdHB.js";function Wo(){let e=null,n=!1,t=null,i=null;function r(o,s){t(o,s),i=e.requestAnimationFrame(r)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function Ys(e){const n=new WeakMap;function t(c,p){const h=c.array,m=c.usage,f=h.byteLength,v=e.createBuffer();e.bindBuffer(p,v),e.bufferData(p,h,m),c.onUploadCallback();let S;if(h instanceof Float32Array)S=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)S=e.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?S=e.HALF_FLOAT:S=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)S=e.SHORT;else if(h instanceof Uint32Array)S=e.UNSIGNED_INT;else if(h instanceof Int32Array)S=e.INT;else if(h instanceof Int8Array)S=e.BYTE;else if(h instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:S,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,p,h){const m=p.array,f=p.updateRanges;if(e.bindBuffer(h,c),f.length===0)e.bufferSubData(h,0,m);else{f.sort((S,D)=>S.start-D.start);let v=0;for(let S=1;S<f.length;S++){const D=f[v],L=f[S];L.start<=D.start+D.count+1?D.count=Math.max(D.count,L.start+L.count-D.start):(++v,f[v]=L)}f.length=v+1;for(let S=0,D=f.length;S<D;S++){const L=f[S];e.bufferSubData(h,L.start*m.BYTES_PER_ELEMENT,m,L.start,L.count)}p.clearUpdateRanges()}p.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const p=n.get(c);p&&(e.deleteBuffer(p.buffer),n.delete(c))}function s(c,p){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const m=n.get(c);(!m||m.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=n.get(c);if(h===void 0)n.set(c,t(c,p));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,p),h.version=c.version}}return{get:r,remove:o,update:s}}var qs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zs=`#ifdef USE_ALPHAHASH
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
#endif`,js=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$s=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Js=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ec=`#ifdef USE_AOMAP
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
#endif`,tc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nc=`#ifdef USE_BATCHING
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
#endif`,ic=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ac=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sc=`#ifdef USE_IRIDESCENCE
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
#endif`,cc=`#ifdef USE_BUMPMAP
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
#endif`,lc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_c=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gc=`#define PI 3.141592653589793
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
} // validated`,vc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ec=`vec3 transformedNormal = objectNormal;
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
#endif`,Sc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ac="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bc=`#ifdef USE_ENVMAP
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
#endif`,Cc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wc=`#ifdef USE_ENVMAP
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
#endif`,Pc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lc=`#ifdef USE_ENVMAP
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
#endif`,yc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ic=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nc=`#ifdef USE_GRADIENTMAP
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
}`,Oc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hc=`uniform bool receiveShadow;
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
#endif`,Gc=`#ifdef USE_ENVMAP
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
#endif`,kc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xc=`PhysicalMaterial material;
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
#endif`,Kc=`struct PhysicalMaterial {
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
}`,Yc=`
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
#endif`,qc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$c=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,el=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,il=`#if defined( USE_POINTS_UV )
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
#endif`,rl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ol=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,al=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ll=`#ifdef USE_MORPHTARGETS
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
#endif`,fl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ul=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ml=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_l=`#ifdef USE_NORMALMAP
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
#endif`,gl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,El=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ml=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Al=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ll=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dl=`float getShadowMask() {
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
}`,Ul=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Il=`#ifdef USE_SKINNING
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
#endif`,Nl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ol=`#ifdef USE_SKINNING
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
#endif`,Fl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kl=`#ifdef USE_TRANSMISSION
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
#endif`,Vl=`#ifdef USE_TRANSMISSION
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
#endif`,zl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ql=`uniform sampler2D t2D;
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
}`,Zl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$l=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ql=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jl=`#include <common>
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
}`,ef=`#if DEPTH_PACKING == 3200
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
}`,tf=`#define DISTANCE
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
}`,nf=`#define DISTANCE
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
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,of=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,af=`uniform float scale;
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
}`,sf=`uniform vec3 diffuse;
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
}`,cf=`#include <common>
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
}`,lf=`uniform vec3 diffuse;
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
}`,ff=`#define LAMBERT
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
}`,uf=`#define LAMBERT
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
}`,df=`#define MATCAP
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
}`,pf=`#define MATCAP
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
}`,hf=`#define NORMAL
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
}`,mf=`#define NORMAL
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
}`,_f=`#define PHONG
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
}`,gf=`#define PHONG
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
}`,vf=`#define STANDARD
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
}`,Ef=`#define STANDARD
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
}`,Sf=`#define TOON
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
}`,Tf=`#define TOON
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
}`,Mf=`uniform float size;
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
}`,xf=`uniform vec3 diffuse;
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
}`,Af=`#include <common>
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
}`,Rf=`uniform vec3 color;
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
}`,bf=`uniform float rotation;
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
}`,Cf=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:qs,alphahash_pars_fragment:Zs,alphamap_fragment:js,alphamap_pars_fragment:$s,alphatest_fragment:Qs,alphatest_pars_fragment:Js,aomap_fragment:ec,aomap_pars_fragment:tc,batching_pars_vertex:nc,batching_vertex:ic,begin_vertex:rc,beginnormal_vertex:oc,bsdfs:ac,iridescence_fragment:sc,bumpmap_pars_fragment:cc,clipping_planes_fragment:lc,clipping_planes_pars_fragment:fc,clipping_planes_pars_vertex:uc,clipping_planes_vertex:dc,color_fragment:pc,color_pars_fragment:hc,color_pars_vertex:mc,color_vertex:_c,common:gc,cube_uv_reflection_fragment:vc,defaultnormal_vertex:Ec,displacementmap_pars_vertex:Sc,displacementmap_vertex:Tc,emissivemap_fragment:Mc,emissivemap_pars_fragment:xc,colorspace_fragment:Ac,colorspace_pars_fragment:Rc,envmap_fragment:bc,envmap_common_pars_fragment:Cc,envmap_pars_fragment:wc,envmap_pars_vertex:Pc,envmap_physical_pars_fragment:Gc,envmap_vertex:Lc,fog_vertex:yc,fog_pars_vertex:Dc,fog_fragment:Uc,fog_pars_fragment:Ic,gradientmap_pars_fragment:Nc,lightmap_pars_fragment:Oc,lights_lambert_fragment:Fc,lights_lambert_pars_fragment:Bc,lights_pars_begin:Hc,lights_toon_fragment:kc,lights_toon_pars_fragment:Vc,lights_phong_fragment:zc,lights_phong_pars_fragment:Wc,lights_physical_fragment:Xc,lights_physical_pars_fragment:Kc,lights_fragment_begin:Yc,lights_fragment_maps:qc,lights_fragment_end:Zc,logdepthbuf_fragment:jc,logdepthbuf_pars_fragment:$c,logdepthbuf_pars_vertex:Qc,logdepthbuf_vertex:Jc,map_fragment:el,map_pars_fragment:tl,map_particle_fragment:nl,map_particle_pars_fragment:il,metalnessmap_fragment:rl,metalnessmap_pars_fragment:ol,morphinstance_vertex:al,morphcolor_vertex:sl,morphnormal_vertex:cl,morphtarget_pars_vertex:ll,morphtarget_vertex:fl,normal_fragment_begin:ul,normal_fragment_maps:dl,normal_pars_fragment:pl,normal_pars_vertex:hl,normal_vertex:ml,normalmap_pars_fragment:_l,clearcoat_normal_fragment_begin:gl,clearcoat_normal_fragment_maps:vl,clearcoat_pars_fragment:El,iridescence_pars_fragment:Sl,opaque_fragment:Tl,packing:Ml,premultiplied_alpha_fragment:xl,project_vertex:Al,dithering_fragment:Rl,dithering_pars_fragment:bl,roughnessmap_fragment:Cl,roughnessmap_pars_fragment:wl,shadowmap_pars_fragment:Pl,shadowmap_pars_vertex:Ll,shadowmap_vertex:yl,shadowmask_pars_fragment:Dl,skinbase_vertex:Ul,skinning_pars_vertex:Il,skinning_vertex:Nl,skinnormal_vertex:Ol,specularmap_fragment:Fl,specularmap_pars_fragment:Bl,tonemapping_fragment:Hl,tonemapping_pars_fragment:Gl,transmission_fragment:kl,transmission_pars_fragment:Vl,uv_pars_fragment:zl,uv_pars_vertex:Wl,uv_vertex:Xl,worldpos_vertex:Kl,background_vert:Yl,background_frag:ql,backgroundCube_vert:Zl,backgroundCube_frag:jl,cube_vert:$l,cube_frag:Ql,depth_vert:Jl,depth_frag:ef,distanceRGBA_vert:tf,distanceRGBA_frag:nf,equirect_vert:rf,equirect_frag:of,linedashed_vert:af,linedashed_frag:sf,meshbasic_vert:cf,meshbasic_frag:lf,meshlambert_vert:ff,meshlambert_frag:uf,meshmatcap_vert:df,meshmatcap_frag:pf,meshnormal_vert:hf,meshnormal_frag:mf,meshphong_vert:_f,meshphong_frag:gf,meshphysical_vert:vf,meshphysical_frag:Ef,meshtoon_vert:Sf,meshtoon_frag:Tf,points_vert:Mf,points_frag:xf,shadow_vert:Af,shadow_frag:Rf,sprite_vert:bf,sprite_frag:Cf},ve={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ht={basic:{uniforms:Ct([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Ct([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new nt(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Ct([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Ct([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Ct([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new nt(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Ct([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Ct([ve.points,ve.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Ct([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Ct([ve.common,ve.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Ct([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Ct([ve.sprite,ve.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Ct([ve.common,ve.displacementmap,{referencePosition:{value:new ke},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Ct([ve.lights,ve.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ht.physical={uniforms:Ct([Ht.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Yn={r:0,b:0,g:0},Jt=new No,wf=new Kt;function Pf(e,n,t,i,r,o,s){const c=new nt(0);let p=o===!0?0:1,h,m,f=null,v=0,S=null;function D(y){let C=y.isScene===!0?y.background:null;return C&&C.isTexture&&(C=(y.backgroundBlurriness>0?t:n).get(C)),C}function L(y){let C=!1;const k=D(y);k===null?d(c,p):k&&k.isColor&&(d(k,1),C=!0);const I=e.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,s):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||C)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(y,C){const k=D(C);k&&(k.isCubeTexture||k.mapping===ci)?(m===void 0&&(m=new xt(new Yi(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Lr(Ht.backgroundCube.uniforms),vertexShader:Ht.backgroundCube.vertexShader,fragmentShader:Ht.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(I,V,$){this.matrixWorld.copyPosition($.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),Jt.copy(C.backgroundRotation),Jt.x*=-1,Jt.y*=-1,Jt.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(Jt.y*=-1,Jt.z*=-1),m.material.uniforms.envMap.value=k,m.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(wf.makeRotationFromEuler(Jt)),m.material.toneMapped=ht.getTransfer(k.colorSpace)!==ft,(f!==k||v!==k.version||S!==e.toneMapping)&&(m.material.needsUpdate=!0,f=k,v=k.version,S=e.toneMapping),m.layers.enableAll(),y.unshift(m,m.geometry,m.material,0,0,null)):k&&k.isTexture&&(h===void 0&&(h=new xt(new wo(2,2),new ln({name:"BackgroundMaterial",uniforms:Lr(Ht.background.uniforms),vertexShader:Ht.background.vertexShader,fragmentShader:Ht.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=k,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.toneMapped=ht.getTransfer(k.colorSpace)!==ft,k.matrixAutoUpdate===!0&&k.updateMatrix(),h.material.uniforms.uvTransform.value.copy(k.matrix),(f!==k||v!==k.version||S!==e.toneMapping)&&(h.material.needsUpdate=!0,f=k,v=k.version,S=e.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function d(y,C){y.getRGB(Yn,Io(e)),i.buffers.color.setClear(Yn.r,Yn.g,Yn.b,C,s)}function N(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(y,C=1){c.set(y),p=C,d(c,p)},getClearAlpha:function(){return p},setClearAlpha:function(y){p=y,d(c,p)},render:L,addToRenderList:g,dispose:N}}function Lf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=v(null);let o=r,s=!1;function c(M,U,K,ie,ee){let oe=!1;const Q=f(ie,K,U);o!==Q&&(o=Q,h(o.object)),oe=S(M,ie,K,ee),oe&&D(M,ie,K,ee),ee!==null&&n.update(ee,e.ELEMENT_ARRAY_BUFFER),(oe||s)&&(s=!1,C(M,U,K,ie),ee!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(ee).buffer))}function p(){return e.createVertexArray()}function h(M){return e.bindVertexArray(M)}function m(M){return e.deleteVertexArray(M)}function f(M,U,K){const ie=K.wireframe===!0;let ee=i[M.id];ee===void 0&&(ee={},i[M.id]=ee);let oe=ee[U.id];oe===void 0&&(oe={},ee[U.id]=oe);let Q=oe[ie];return Q===void 0&&(Q=v(p()),oe[ie]=Q),Q}function v(M){const U=[],K=[],ie=[];for(let ee=0;ee<t;ee++)U[ee]=0,K[ee]=0,ie[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:K,attributeDivisors:ie,object:M,attributes:{},index:null}}function S(M,U,K,ie){const ee=o.attributes,oe=U.attributes;let Q=0;const he=K.getAttributes();for(const q in he)if(he[q].location>=0){const be=ee[q];let Ge=oe[q];if(Ge===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Ge=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Ge=M.instanceColor)),be===void 0||be.attribute!==Ge||Ge&&be.data!==Ge.data)return!0;Q++}return o.attributesNum!==Q||o.index!==ie}function D(M,U,K,ie){const ee={},oe=U.attributes;let Q=0;const he=K.getAttributes();for(const q in he)if(he[q].location>=0){let be=oe[q];be===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(be=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(be=M.instanceColor));const Ge={};Ge.attribute=be,be&&be.data&&(Ge.data=be.data),ee[q]=Ge,Q++}o.attributes=ee,o.attributesNum=Q,o.index=ie}function L(){const M=o.newAttributes;for(let U=0,K=M.length;U<K;U++)M[U]=0}function g(M){d(M,0)}function d(M,U){const K=o.newAttributes,ie=o.enabledAttributes,ee=o.attributeDivisors;K[M]=1,ie[M]===0&&(e.enableVertexAttribArray(M),ie[M]=1),ee[M]!==U&&(e.vertexAttribDivisor(M,U),ee[M]=U)}function N(){const M=o.newAttributes,U=o.enabledAttributes;for(let K=0,ie=U.length;K<ie;K++)U[K]!==M[K]&&(e.disableVertexAttribArray(K),U[K]=0)}function y(M,U,K,ie,ee,oe,Q){Q===!0?e.vertexAttribIPointer(M,U,K,ee,oe):e.vertexAttribPointer(M,U,K,ie,ee,oe)}function C(M,U,K,ie){L();const ee=ie.attributes,oe=K.getAttributes(),Q=U.defaultAttributeValues;for(const he in oe){const q=oe[he];if(q.location>=0){let Te=ee[he];if(Te===void 0&&(he==="instanceMatrix"&&M.instanceMatrix&&(Te=M.instanceMatrix),he==="instanceColor"&&M.instanceColor&&(Te=M.instanceColor)),Te!==void 0){const be=Te.normalized,Ge=Te.itemSize,We=n.get(Te);if(We===void 0)continue;const Je=We.buffer,it=We.type,Qe=We.bytesPerElement,W=it===e.INT||it===e.UNSIGNED_INT||Te.gpuType===Po;if(Te.isInterleavedBufferAttribute){const te=Te.data,Ee=te.stride,Ne=Te.offset;if(te.isInstancedInterleavedBuffer){for(let Pe=0;Pe<q.locationSize;Pe++)d(q.location+Pe,te.meshPerAttribute);M.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Pe=0;Pe<q.locationSize;Pe++)g(q.location+Pe);e.bindBuffer(e.ARRAY_BUFFER,Je);for(let Pe=0;Pe<q.locationSize;Pe++)y(q.location+Pe,Ge/q.locationSize,it,be,Ee*Qe,(Ne+Ge/q.locationSize*Pe)*Qe,W)}else{if(Te.isInstancedBufferAttribute){for(let te=0;te<q.locationSize;te++)d(q.location+te,Te.meshPerAttribute);M.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let te=0;te<q.locationSize;te++)g(q.location+te);e.bindBuffer(e.ARRAY_BUFFER,Je);for(let te=0;te<q.locationSize;te++)y(q.location+te,Ge/q.locationSize,it,be,Ge*Qe,Ge/q.locationSize*te*Qe,W)}}else if(Q!==void 0){const be=Q[he];if(be!==void 0)switch(be.length){case 2:e.vertexAttrib2fv(q.location,be);break;case 3:e.vertexAttrib3fv(q.location,be);break;case 4:e.vertexAttrib4fv(q.location,be);break;default:e.vertexAttrib1fv(q.location,be)}}}}N()}function k(){$();for(const M in i){const U=i[M];for(const K in U){const ie=U[K];for(const ee in ie)m(ie[ee].object),delete ie[ee];delete U[K]}delete i[M]}}function I(M){if(i[M.id]===void 0)return;const U=i[M.id];for(const K in U){const ie=U[K];for(const ee in ie)m(ie[ee].object),delete ie[ee];delete U[K]}delete i[M.id]}function V(M){for(const U in i){const K=i[U];if(K[M.id]===void 0)continue;const ie=K[M.id];for(const ee in ie)m(ie[ee].object),delete ie[ee];delete K[M.id]}}function $(){x(),s=!0,o!==r&&(o=r,h(o.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:$,resetDefaultState:x,dispose:k,releaseStatesOfGeometry:I,releaseStatesOfProgram:V,initAttributes:L,enableAttribute:g,disableUnusedAttributes:N}}function yf(e,n,t){let i;function r(h){i=h}function o(h,m){e.drawArrays(i,h,m),t.update(m,i,1)}function s(h,m,f){f!==0&&(e.drawArraysInstanced(i,h,m,f),t.update(m,i,f))}function c(h,m,f){if(f===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,m,0,f);let S=0;for(let D=0;D<f;D++)S+=m[D];t.update(S,i,1)}function p(h,m,f,v){if(f===0)return;const S=n.get("WEBGL_multi_draw");if(S===null)for(let D=0;D<h.length;D++)s(h[D],m[D],v[D]);else{S.multiDrawArraysInstancedWEBGL(i,h,0,m,0,v,0,f);let D=0;for(let L=0;L<f;L++)D+=m[L]*v[L];t.update(D,i,1)}}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=c,this.renderMultiDrawInstances=p}function Df(e,n,t,i){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const V=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(V){return!(V!==At&&i.convert(V)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(V){const $=V===Zt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(V!==cn&&i.convert(V)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&V!==kt&&!$)}function p(V){if(V==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=p(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const f=t.logarithmicDepthBuffer===!0,v=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),S=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),D=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),N=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),C=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),k=D>0,I=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:p,textureFormatReadable:s,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:v,maxTextures:S,maxVertexTextures:D,maxTextureSize:L,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:N,maxVaryings:y,maxFragmentUniforms:C,vertexTextures:k,maxSamples:I}}function Uf(e){const n=this;let t=null,i=0,r=!1,o=!1;const s=new xo,c=new tt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(f,v){const S=f.length!==0||v||i!==0||r;return r=v,i=f.length,S},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,v){t=m(f,v,0)},this.setState=function(f,v,S){const D=f.clippingPlanes,L=f.clipIntersection,g=f.clipShadows,d=e.get(f);if(!r||D===null||D.length===0||o&&!g)o?m(null):h();else{const N=o?0:i,y=N*4;let C=d.clippingState||null;p.value=C,C=m(D,v,y,S);for(let k=0;k!==y;++k)C[k]=t[k];d.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=N}};function h(){p.value!==t&&(p.value=t,p.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function m(f,v,S,D){const L=f!==null?f.length:0;let g=null;if(L!==0){if(g=p.value,D!==!0||g===null){const d=S+L*4,N=v.matrixWorldInverse;c.getNormalMatrix(N),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,C=S;y!==L;++y,C+=4)s.copy(f[y]).applyMatrix4(N,c),s.normal.toArray(g,C),g[C+3]=s.constant}p.value=g,p.needsUpdate=!0}return n.numPlanes=L,n.numIntersection=0,g}}function If(e){let n=new WeakMap;function t(s,c){return c===Bi?s.mapping=Fn:c===Hi&&(s.mapping=An),s}function i(s){if(s&&s.isTexture){const c=s.mapping;if(c===Bi||c===Hi)if(n.has(s)){const p=n.get(s).texture;return t(p,s.mapping)}else{const p=s.image;if(p&&p.height>0){const h=new Ya(p.height);return h.fromEquirectangularTexture(e,s),n.set(s,h),s.addEventListener("dispose",r),t(h.texture,s.mapping)}else return null}}return s}function r(s){const c=s.target;c.removeEventListener("dispose",r);const p=n.get(c);p!==void 0&&(n.delete(c),p.dispose())}function o(){n=new WeakMap}return{get:i,dispose:o}}const gn=4,Br=[.125,.215,.35,.446,.526,.582],rn=20,vi=new Fo,Hr=new nt;let Ei=null,Si=0,Ti=0,Mi=!1;const nn=(1+Math.sqrt(5))/2,un=1/nn,Gr=[new ke(-nn,un,0),new ke(nn,un,0),new ke(-un,0,nn),new ke(un,0,nn),new ke(0,nn,-un),new ke(0,nn,un),new ke(-1,1,-1),new ke(1,1,-1),new ke(-1,1,1),new ke(1,1,1)],Nf=new ke;class kr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,r=100,o={}){const{size:s=256,position:c=Nf}=o;Ei=this._renderer.getRenderTarget(),Si=this._renderer.getActiveCubeFace(),Ti=this._renderer.getActiveMipmapLevel(),Mi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(n,i,r,p,c),t>0&&this._blur(p,0,0,t),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Ei,Si,Ti),this._renderer.xr.enabled=Mi,n.scissorTest=!1,qn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Fn||n.mapping===An?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Ei=this._renderer.getRenderTarget(),Si=this._renderer.getActiveCubeFace(),Ti=this._renderer.getActiveMipmapLevel(),Mi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:Zt,format:At,colorSpace:vt,depthBuffer:!1},r=Vr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vr(n,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Of(o)),this._blurMaterial=Ff(o,n,t)}return r}_compileMaterial(n){const t=new xt(this._lodPlanes[0],n);this._renderer.compile(t,vi)}_sceneToCubeUV(n,t,i,r,o){const p=new Dn(90,1,t,i),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],f=this._renderer,v=f.autoClear,S=f.toneMapping;f.getClearColor(Hr),f.toneMapping=jt,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const L=new mn({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1}),g=new xt(new Yi,L);let d=!1;const N=n.background;N?N.isColor&&(L.color.copy(N),n.background=null,d=!0):(L.color.copy(Hr),d=!0);for(let y=0;y<6;y++){const C=y%3;C===0?(p.up.set(0,h[y],0),p.position.set(o.x,o.y,o.z),p.lookAt(o.x+m[y],o.y,o.z)):C===1?(p.up.set(0,0,h[y]),p.position.set(o.x,o.y,o.z),p.lookAt(o.x,o.y+m[y],o.z)):(p.up.set(0,h[y],0),p.position.set(o.x,o.y,o.z),p.lookAt(o.x,o.y,o.z+m[y]));const k=this._cubeSize;qn(r,C*k,y>2?k:0,k,k),f.setRenderTarget(r),d&&f.render(g,p),f.render(n,p)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=S,f.autoClear=v,n.background=N}_textureToCubeUV(n,t){const i=this._renderer,r=n.mapping===Fn||n.mapping===An;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wr()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zr());const o=r?this._cubemapMaterial:this._equirectMaterial,s=new xt(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=n;const p=this._cubeSize;qn(t,0,0,3*p,2*p),i.setRenderTarget(t),i.render(s,vi)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=Gr[(r-o-1)%Gr.length];this._blur(n,o-1,o,s,c)}t.autoClear=i}_blur(n,t,i,r,o){const s=this._pingPongRenderTarget;this._halfBlur(n,s,t,i,r,"latitudinal",o),this._halfBlur(s,n,i,i,r,"longitudinal",o)}_halfBlur(n,t,i,r,o,s,c){const p=this._renderer,h=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,f=new xt(this._lodPlanes[r],h),v=h.uniforms,S=this._sizeLods[i]-1,D=isFinite(o)?Math.PI/(2*S):2*Math.PI/(2*rn-1),L=o/D,g=isFinite(o)?1+Math.floor(m*L):rn;g>rn&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${rn}`);const d=[];let N=0;for(let V=0;V<rn;++V){const $=V/L,x=Math.exp(-$*$/2);d.push(x),V===0?N+=x:V<g&&(N+=2*x)}for(let V=0;V<d.length;V++)d[V]=d[V]/N;v.envMap.value=n.texture,v.samples.value=g,v.weights.value=d,v.latitudinal.value=s==="latitudinal",c&&(v.poleAxis.value=c);const{_lodMax:y}=this;v.dTheta.value=D,v.mipInt.value=y-i;const C=this._sizeLods[r],k=3*C*(r>y-gn?r-y+gn:0),I=4*(this._cubeSize-C);qn(t,k,I,3*C,2*C),p.setRenderTarget(t),p.render(f,vi)}}function Of(e){const n=[],t=[],i=[];let r=e;const o=e-gn+1+Br.length;for(let s=0;s<o;s++){const c=Math.pow(2,r);t.push(c);let p=1/c;s>e-gn?p=Br[s-e+gn-1]:s===0&&(p=0),i.push(p);const h=1/(c-2),m=-h,f=1+h,v=[m,m,f,m,f,f,m,m,f,f,m,f],S=6,D=6,L=3,g=2,d=1,N=new Float32Array(L*D*S),y=new Float32Array(g*D*S),C=new Float32Array(d*D*S);for(let I=0;I<S;I++){const V=I%3*2/3-1,$=I>2?0:-1,x=[V,$,0,V+2/3,$,0,V+2/3,$+1,0,V,$,0,V+2/3,$+1,0,V,$+1,0];N.set(x,L*D*I),y.set(v,g*D*I);const M=[I,I,I,I,I,I];C.set(M,d*D*I)}const k=new si;k.setAttribute("position",new $t(N,L)),k.setAttribute("uv",new $t(y,g)),k.setAttribute("faceIndex",new $t(C,d)),n.push(k),r>gn&&r--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Vr(e,n,t){const i=new Mn(e,n,t);return i.texture.mapping=ci,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qn(e,n,t,i,r){e.viewport.set(n,t,i,r),e.scissor.set(n,t,i,r)}function Ff(e,n,t){const i=new Float32Array(rn),r=new ke(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:rn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zi(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function zr(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zi(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Wr(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Zi(){return`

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
	`}function Bf(e){let n=new WeakMap,t=null;function i(c){if(c&&c.isTexture){const p=c.mapping,h=p===Bi||p===Hi,m=p===Fn||p===An;if(h||m){let f=n.get(c);const v=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==v)return t===null&&(t=new kr(e)),f=h?t.fromEquirectangular(c,f):t.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,n.set(c,f),f.texture;if(f!==void 0)return f.texture;{const S=c.image;return h&&S&&S.height>0||m&&S&&r(S)?(t===null&&(t=new kr(e)),f=h?t.fromEquirectangular(c):t.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,n.set(c,f),c.addEventListener("dispose",o),f.texture):null}}}return c}function r(c){let p=0;const h=6;for(let m=0;m<h;m++)c[m]!==void 0&&p++;return p===h}function o(c){const p=c.target;p.removeEventListener("dispose",o);const h=n.get(p);h!==void 0&&(n.delete(p),h.dispose())}function s(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function Hf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Li("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Gf(e,n,t,i){const r={},o=new WeakMap;function s(f){const v=f.target;v.index!==null&&n.remove(v.index);for(const D in v.attributes)n.remove(v.attributes[D]);v.removeEventListener("dispose",s),delete r[v.id];const S=o.get(v);S&&(n.remove(S),o.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(f,v){return r[v.id]===!0||(v.addEventListener("dispose",s),r[v.id]=!0,t.memory.geometries++),v}function p(f){const v=f.attributes;for(const S in v)n.update(v[S],e.ARRAY_BUFFER)}function h(f){const v=[],S=f.index,D=f.attributes.position;let L=0;if(S!==null){const N=S.array;L=S.version;for(let y=0,C=N.length;y<C;y+=3){const k=N[y+0],I=N[y+1],V=N[y+2];v.push(k,I,I,V,V,k)}}else if(D!==void 0){const N=D.array;L=D.version;for(let y=0,C=N.length/3-1;y<C;y+=3){const k=y+0,I=y+1,V=y+2;v.push(k,I,I,V,V,k)}}else return;const g=new(Ja(v)?$a:Qa)(v,1);g.version=L;const d=o.get(f);d&&n.remove(d),o.set(f,g)}function m(f){const v=o.get(f);if(v){const S=f.index;S!==null&&v.version<S.version&&h(f)}else h(f);return o.get(f)}return{get:c,update:p,getWireframeAttribute:m}}function kf(e,n,t){let i;function r(v){i=v}let o,s;function c(v){o=v.type,s=v.bytesPerElement}function p(v,S){e.drawElements(i,S,o,v*s),t.update(S,i,1)}function h(v,S,D){D!==0&&(e.drawElementsInstanced(i,S,o,v*s,D),t.update(S,i,D))}function m(v,S,D){if(D===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,S,0,o,v,0,D);let g=0;for(let d=0;d<D;d++)g+=S[d];t.update(g,i,1)}function f(v,S,D,L){if(D===0)return;const g=n.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<v.length;d++)h(v[d]/s,S[d],L[d]);else{g.multiDrawElementsInstancedWEBGL(i,S,0,o,v,0,L,0,D);let d=0;for(let N=0;N<D;N++)d+=S[N]*L[N];t.update(d,i,1)}}this.setMode=r,this.setIndex=c,this.render=p,this.renderInstances=h,this.renderMultiDraw=m,this.renderMultiDrawInstances=f}function Vf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,c){switch(t.calls++,s){case e.TRIANGLES:t.triangles+=c*(o/3);break;case e.LINES:t.lines+=c*(o/2);break;case e.LINE_STRIP:t.lines+=c*(o-1);break;case e.LINE_LOOP:t.lines+=c*o;break;case e.POINTS:t.points+=c*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function zf(e,n,t){const i=new WeakMap,r=new Mt;function o(s,c,p){const h=s.morphTargetInfluences,m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=m!==void 0?m.length:0;let v=i.get(c);if(v===void 0||v.count!==f){let x=function(){V.dispose(),i.delete(c),c.removeEventListener("dispose",x)};v!==void 0&&v.texture.dispose();const S=c.morphAttributes.position!==void 0,D=c.morphAttributes.normal!==void 0,L=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],d=c.morphAttributes.normal||[],N=c.morphAttributes.color||[];let y=0;S===!0&&(y=1),D===!0&&(y=2),L===!0&&(y=3);let C=c.attributes.position.count*y,k=1;C>n.maxTextureSize&&(k=Math.ceil(C/n.maxTextureSize),C=n.maxTextureSize);const I=new Float32Array(C*k*4*f),V=new Uo(I,C,k,f);V.type=kt,V.needsUpdate=!0;const $=y*4;for(let M=0;M<f;M++){const U=g[M],K=d[M],ie=N[M],ee=C*k*4*M;for(let oe=0;oe<U.count;oe++){const Q=oe*$;S===!0&&(r.fromBufferAttribute(U,oe),I[ee+Q+0]=r.x,I[ee+Q+1]=r.y,I[ee+Q+2]=r.z,I[ee+Q+3]=0),D===!0&&(r.fromBufferAttribute(K,oe),I[ee+Q+4]=r.x,I[ee+Q+5]=r.y,I[ee+Q+6]=r.z,I[ee+Q+7]=0),L===!0&&(r.fromBufferAttribute(ie,oe),I[ee+Q+8]=r.x,I[ee+Q+9]=r.y,I[ee+Q+10]=r.z,I[ee+Q+11]=ie.itemSize===4?r.w:1)}}v={count:f,texture:V,size:new ct(C,k)},i.set(c,v),c.addEventListener("dispose",x)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",s.morphTexture,t);else{let S=0;for(let L=0;L<h.length;L++)S+=h[L];const D=c.morphTargetsRelative?1:1-S;p.getUniforms().setValue(e,"morphTargetBaseInfluence",D),p.getUniforms().setValue(e,"morphTargetInfluences",h)}p.getUniforms().setValue(e,"morphTargetsTexture",v.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",v.size)}return{update:o}}function Wf(e,n,t,i){let r=new WeakMap;function o(p){const h=i.render.frame,m=p.geometry,f=n.get(p,m);if(r.get(f)!==h&&(n.update(f),r.set(f,h)),p.isInstancedMesh&&(p.hasEventListener("dispose",c)===!1&&p.addEventListener("dispose",c),r.get(p)!==h&&(t.update(p.instanceMatrix,e.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,e.ARRAY_BUFFER),r.set(p,h))),p.isSkinnedMesh){const v=p.skeleton;r.get(v)!==h&&(v.update(),r.set(v,h))}return f}function s(){r=new WeakMap}function c(p){const h=p.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:s}}const Xo=new Gi,Xr=new vo(1,1),Ko=new Uo,Yo=new fs,qo=new ls,Kr=[],Yr=[],qr=new Float32Array(16),Zr=new Float32Array(9),jr=new Float32Array(4);function Rn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let o=Kr[r];if(o===void 0&&(o=new Float32Array(r),Kr[r]=o),n!==0){i.toArray(o,0);for(let s=1,c=0;s!==n;++s)c+=t,e[s].toArray(o,c)}return o}function St(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Tt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function li(e,n){let t=Yr[n];t===void 0&&(t=new Int32Array(n),Yr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Xf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Kf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(St(t,n))return;e.uniform2fv(this.addr,n),Tt(t,n)}}function Yf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(St(t,n))return;e.uniform3fv(this.addr,n),Tt(t,n)}}function qf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(St(t,n))return;e.uniform4fv(this.addr,n),Tt(t,n)}}function Zf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(St(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Tt(t,n)}else{if(St(t,i))return;jr.set(i),e.uniformMatrix2fv(this.addr,!1,jr),Tt(t,i)}}function jf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(St(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Tt(t,n)}else{if(St(t,i))return;Zr.set(i),e.uniformMatrix3fv(this.addr,!1,Zr),Tt(t,i)}}function $f(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(St(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Tt(t,n)}else{if(St(t,i))return;qr.set(i),e.uniformMatrix4fv(this.addr,!1,qr),Tt(t,i)}}function Qf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Jf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(St(t,n))return;e.uniform2iv(this.addr,n),Tt(t,n)}}function eu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(St(t,n))return;e.uniform3iv(this.addr,n),Tt(t,n)}}function tu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(St(t,n))return;e.uniform4iv(this.addr,n),Tt(t,n)}}function nu(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function iu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(St(t,n))return;e.uniform2uiv(this.addr,n),Tt(t,n)}}function ru(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(St(t,n))return;e.uniform3uiv(this.addr,n),Tt(t,n)}}function ou(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(St(t,n))return;e.uniform4uiv(this.addr,n),Tt(t,n)}}function au(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?(Xr.compareFunction=Mo,o=Xr):o=Xo,t.setTexture2D(n||o,r)}function su(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Yo,r)}function cu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(n||qo,r)}function lu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||Ko,r)}function fu(e){switch(e){case 5126:return Xf;case 35664:return Kf;case 35665:return Yf;case 35666:return qf;case 35674:return Zf;case 35675:return jf;case 35676:return $f;case 5124:case 35670:return Qf;case 35667:case 35671:return Jf;case 35668:case 35672:return eu;case 35669:case 35673:return tu;case 5125:return nu;case 36294:return iu;case 36295:return ru;case 36296:return ou;case 35678:case 36198:case 36298:case 36306:case 35682:return au;case 35679:case 36299:case 36307:return su;case 35680:case 36300:case 36308:case 36293:return cu;case 36289:case 36303:case 36311:case 36292:return lu}}function uu(e,n){e.uniform1fv(this.addr,n)}function du(e,n){const t=Rn(n,this.size,2);e.uniform2fv(this.addr,t)}function pu(e,n){const t=Rn(n,this.size,3);e.uniform3fv(this.addr,t)}function hu(e,n){const t=Rn(n,this.size,4);e.uniform4fv(this.addr,t)}function mu(e,n){const t=Rn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function _u(e,n){const t=Rn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function gu(e,n){const t=Rn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function vu(e,n){e.uniform1iv(this.addr,n)}function Eu(e,n){e.uniform2iv(this.addr,n)}function Su(e,n){e.uniform3iv(this.addr,n)}function Tu(e,n){e.uniform4iv(this.addr,n)}function Mu(e,n){e.uniform1uiv(this.addr,n)}function xu(e,n){e.uniform2uiv(this.addr,n)}function Au(e,n){e.uniform3uiv(this.addr,n)}function Ru(e,n){e.uniform4uiv(this.addr,n)}function bu(e,n,t){const i=this.cache,r=n.length,o=li(t,r);St(i,o)||(e.uniform1iv(this.addr,o),Tt(i,o));for(let s=0;s!==r;++s)t.setTexture2D(n[s]||Xo,o[s])}function Cu(e,n,t){const i=this.cache,r=n.length,o=li(t,r);St(i,o)||(e.uniform1iv(this.addr,o),Tt(i,o));for(let s=0;s!==r;++s)t.setTexture3D(n[s]||Yo,o[s])}function wu(e,n,t){const i=this.cache,r=n.length,o=li(t,r);St(i,o)||(e.uniform1iv(this.addr,o),Tt(i,o));for(let s=0;s!==r;++s)t.setTextureCube(n[s]||qo,o[s])}function Pu(e,n,t){const i=this.cache,r=n.length,o=li(t,r);St(i,o)||(e.uniform1iv(this.addr,o),Tt(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(n[s]||Ko,o[s])}function Lu(e){switch(e){case 5126:return uu;case 35664:return du;case 35665:return pu;case 35666:return hu;case 35674:return mu;case 35675:return _u;case 35676:return gu;case 5124:case 35670:return vu;case 35667:case 35671:return Eu;case 35668:case 35672:return Su;case 35669:case 35673:return Tu;case 5125:return Mu;case 36294:return xu;case 36295:return Au;case 36296:return Ru;case 35678:case 36198:case 36298:case 36306:case 35682:return bu;case 35679:case 36299:case 36307:return Cu;case 35680:case 36300:case 36308:case 36293:return wu;case 36289:case 36303:case 36311:case 36292:return Pu}}class yu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fu(t.type)}}class Du{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lu(t.type)}}class Uu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let o=0,s=r.length;o!==s;++o){const c=r[o];c.setValue(n,t[c.id],i)}}}const xi=/(\w+)(\])?(\[|\.)?/g;function $r(e,n){e.seq.push(n),e.map[n.id]=n}function Iu(e,n,t){const i=e.name,r=i.length;for(xi.lastIndex=0;;){const o=xi.exec(i),s=xi.lastIndex;let c=o[1];const p=o[2]==="]",h=o[3];if(p&&(c=c|0),h===void 0||h==="["&&s+2===r){$r(t,h===void 0?new yu(c,e,n):new Du(c,e,n));break}else{let f=t.map[c];f===void 0&&(f=new Uu(c),$r(t,f)),t=f}}}class ei{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=n.getActiveUniform(t,r),s=n.getUniformLocation(t,o.name);Iu(o,s,this)}}setValue(n,t,i,r){const o=this.map[t];o!==void 0&&o.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let o=0,s=t.length;o!==s;++o){const c=t[o],p=i[c.id];p.needsUpdate!==!1&&c.setValue(n,p.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,o=n.length;r!==o;++r){const s=n[r];s.id in t&&i.push(s)}return i}}function Qr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Nu=37297;let Ou=0;function Fu(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let s=r;s<o;s++){const c=s+1;i.push(`${c===n?">":" "} ${c}: ${t[s]}`)}return i.join(`
`)}const Jr=new tt;function Bu(e){ht._getMatrix(Jr,ht.workingColorSpace,e);const n=`mat3( ${Jr.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(e)){case Oo:return[n,"LinearTransferOETF"];case ft:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function eo(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const c=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+Fu(e.getShaderSource(n),c)}else return o}function Hu(e,n){const t=Bu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gu(e,n){let t;switch(n){case cs:t="Linear";break;case ss:t="Reinhard";break;case as:t="Cineon";break;case os:t="ACESFilmic";break;case rs:t="AgX";break;case is:t="Neutral";break;case ns:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zn=new ke;function ku(){ht.getLuminanceCoefficients(Zn);const e=Zn.x.toFixed(4),n=Zn.y.toFixed(4),t=Zn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yn).join(`
`)}function zu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Wu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=e.getActiveAttrib(n,r),s=o.name;let c=1;o.type===e.FLOAT_MAT2&&(c=2),o.type===e.FLOAT_MAT3&&(c=3),o.type===e.FLOAT_MAT4&&(c=4),t[s]={type:o.type,location:e.getAttribLocation(n,s),locationSize:c}}return t}function yn(e){return e!==""}function to(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function no(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Xu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vi(e){return e.replace(Xu,Yu)}const Ku=new Map;function Yu(e,n){let t=qe[n];if(t===void 0){const i=Ku.get(n);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Vi(t)}const qu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function io(e){return e.replace(qu,Zu)}function Zu(e,n,t,i){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function ro(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function ju(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Ao?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===ts?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Xt&&(n="SHADOWMAP_TYPE_VSM"),n}function $u(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Fn:case An:n="ENVMAP_TYPE_CUBE";break;case ci:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Qu(e){let n="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===An&&(n="ENVMAP_MODE_REFRACTION"),n}function Ju(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case hs:n="ENVMAP_BLENDING_MULTIPLY";break;case ps:n="ENVMAP_BLENDING_MIX";break;case ds:n="ENVMAP_BLENDING_ADD";break}return n}function ed(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function td(e,n,t,i){const r=e.getContext(),o=t.defines;let s=t.vertexShader,c=t.fragmentShader;const p=ju(t),h=$u(t),m=Qu(t),f=Ju(t),v=ed(t),S=Vu(t),D=zu(o),L=r.createProgram();let g,d,N=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,D].filter(yn).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,D].filter(yn).join(`
`),d.length>0&&(d+=`
`)):(g=[ro(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,D,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yn).join(`
`),d=[ro(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,D,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+f:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jt?"#define TONE_MAPPING":"",t.toneMapping!==jt?qe.tonemapping_pars_fragment:"",t.toneMapping!==jt?Gu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Hu("linearToOutputTexel",t.outputColorSpace),ku(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yn).join(`
`)),s=Vi(s),s=to(s,t),s=no(s,t),c=Vi(c),c=to(c,t),c=no(c,t),s=io(s),c=io(c),t.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,g=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Dr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=N+g+s,C=N+d+c,k=Qr(r,r.VERTEX_SHADER,y),I=Qr(r,r.FRAGMENT_SHADER,C);r.attachShader(L,k),r.attachShader(L,I),t.index0AttributeName!==void 0?r.bindAttribLocation(L,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(L,0,"position"),r.linkProgram(L);function V(U){if(e.debug.checkShaderErrors){const K=r.getProgramInfoLog(L)||"",ie=r.getShaderInfoLog(k)||"",ee=r.getShaderInfoLog(I)||"",oe=K.trim(),Q=ie.trim(),he=ee.trim();let q=!0,Te=!0;if(r.getProgramParameter(L,r.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,L,k,I);else{const be=eo(r,k,"vertex"),Ge=eo(r,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(L,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+oe+`
`+be+`
`+Ge)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(Q===""||he==="")&&(Te=!1);Te&&(U.diagnostics={runnable:q,programLog:oe,vertexShader:{log:Q,prefix:g},fragmentShader:{log:he,prefix:d}})}r.deleteShader(k),r.deleteShader(I),$=new ei(r,L),x=Wu(r,L)}let $;this.getUniforms=function(){return $===void 0&&V(this),$};let x;this.getAttributes=function(){return x===void 0&&V(this),x};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(L,Nu)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(L),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ou++,this.cacheKey=n,this.usedTimes=1,this.program=L,this.vertexShader=k,this.fragmentShader=I,this}let nd=0;class id{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(n);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new rd(n),t.set(n,i)),i}}class rd{constructor(n){this.id=nd++,this.code=n,this.usedTimes=0}}function od(e,n,t,i,r,o,s){const c=new es,p=new id,h=new Set,m=[],f=r.logarithmicDepthBuffer,v=r.vertexTextures;let S=r.precision;const D={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function L(x){return h.add(x),x===0?"uv":`uv${x}`}function g(x,M,U,K,ie){const ee=K.fog,oe=ie.geometry,Q=x.isMeshStandardMaterial?K.environment:null,he=(x.isMeshStandardMaterial?t:n).get(x.envMap||Q),q=he&&he.mapping===ci?he.image.height:null,Te=D[x.type];x.precision!==null&&(S=r.getMaxPrecision(x.precision),S!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",S,"instead."));const be=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Ge=be!==void 0?be.length:0;let We=0;oe.morphAttributes.position!==void 0&&(We=1),oe.morphAttributes.normal!==void 0&&(We=2),oe.morphAttributes.color!==void 0&&(We=3);let Je,it,Qe,W;if(Te){const et=Ht[Te];Je=et.vertexShader,it=et.fragmentShader}else Je=x.vertexShader,it=x.fragmentShader,p.update(x),Qe=p.getVertexShaderID(x),W=p.getFragmentShaderID(x);const te=e.getRenderTarget(),Ee=e.state.buffers.depth.getReversed(),Ne=ie.isInstancedMesh===!0,Pe=ie.isBatchedMesh===!0,Ye=!!x.map,mt=!!x.matcap,w=!!he,at=!!x.aoMap,Ve=!!x.lightMap,Fe=!!x.bumpMap,Ae=!!x.normalMap,st=!!x.displacementMap,Me=!!x.emissiveMap,Xe=!!x.metalnessMap,_t=!!x.roughnessMap,dt=x.anisotropy>0,b=x.clearcoat>0,_=x.dispersion>0,H=x.iridescence>0,j=x.sheen>0,re=x.transmission>0,Y=dt&&!!x.anisotropyMap,Le=b&&!!x.clearcoatMap,ue=b&&!!x.clearcoatNormalMap,Ce=b&&!!x.clearcoatRoughnessMap,ye=H&&!!x.iridescenceMap,le=H&&!!x.iridescenceThicknessMap,me=j&&!!x.sheenColorMap,Re=j&&!!x.sheenRoughnessMap,we=!!x.specularMap,_e=!!x.specularColorMap,De=!!x.specularIntensityMap,P=re&&!!x.transmissionMap,fe=re&&!!x.thicknessMap,z=!!x.gradientMap,Se=!!x.alphaMap,se=x.alphaTest>0,J=!!x.alphaHash,xe=!!x.extensions;let ze=jt;x.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ze=e.toneMapping);const rt={shaderID:Te,shaderType:x.type,shaderName:x.name,vertexShader:Je,fragmentShader:it,defines:x.defines,customVertexShaderID:Qe,customFragmentShaderID:W,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:S,batching:Pe,batchingColor:Pe&&ie._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&ie.instanceColor!==null,instancingMorph:Ne&&ie.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:vt,alphaToCoverage:!!x.alphaToCoverage,map:Ye,matcap:mt,envMap:w,envMapMode:w&&he.mapping,envMapCubeUVHeight:q,aoMap:at,lightMap:Ve,bumpMap:Fe,normalMap:Ae,displacementMap:v&&st,emissiveMap:Me,normalMapObjectSpace:Ae&&x.normalMapType===ja,normalMapTangentSpace:Ae&&x.normalMapType===Za,metalnessMap:Xe,roughnessMap:_t,anisotropy:dt,anisotropyMap:Y,clearcoat:b,clearcoatMap:Le,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ce,dispersion:_,iridescence:H,iridescenceMap:ye,iridescenceThicknessMap:le,sheen:j,sheenColorMap:me,sheenRoughnessMap:Re,specularMap:we,specularColorMap:_e,specularIntensityMap:De,transmission:re,transmissionMap:P,thicknessMap:fe,gradientMap:z,opaque:x.transparent===!1&&x.blending===Jn&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:se,alphaHash:J,combine:x.combine,mapUv:Ye&&L(x.map.channel),aoMapUv:at&&L(x.aoMap.channel),lightMapUv:Ve&&L(x.lightMap.channel),bumpMapUv:Fe&&L(x.bumpMap.channel),normalMapUv:Ae&&L(x.normalMap.channel),displacementMapUv:st&&L(x.displacementMap.channel),emissiveMapUv:Me&&L(x.emissiveMap.channel),metalnessMapUv:Xe&&L(x.metalnessMap.channel),roughnessMapUv:_t&&L(x.roughnessMap.channel),anisotropyMapUv:Y&&L(x.anisotropyMap.channel),clearcoatMapUv:Le&&L(x.clearcoatMap.channel),clearcoatNormalMapUv:ue&&L(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&L(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&L(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&L(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&L(x.sheenColorMap.channel),sheenRoughnessMapUv:Re&&L(x.sheenRoughnessMap.channel),specularMapUv:we&&L(x.specularMap.channel),specularColorMapUv:_e&&L(x.specularColorMap.channel),specularIntensityMapUv:De&&L(x.specularIntensityMap.channel),transmissionMapUv:P&&L(x.transmissionMap.channel),thicknessMapUv:fe&&L(x.thicknessMap.channel),alphaMapUv:Se&&L(x.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(Ae||dt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:ie.isPoints===!0&&!!oe.attributes.uv&&(Ye||Se),fog:!!ee,useFog:x.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ee,skinning:ie.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:Ge,morphTextureStride:We,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:ze,decodeVideoTexture:Ye&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===ft,decodeVideoTextureEmissive:Me&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gt,flipSided:x.side===wt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xe&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&x.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return rt.vertexUv1s=h.has(1),rt.vertexUv2s=h.has(2),rt.vertexUv3s=h.has(3),h.clear(),rt}function d(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const U in x.defines)M.push(U),M.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(N(M,x),y(M,x),M.push(e.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function N(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function y(x,M){c.disableAll(),M.supportsVertexTextures&&c.enable(0),M.instancing&&c.enable(1),M.instancingColor&&c.enable(2),M.instancingMorph&&c.enable(3),M.matcap&&c.enable(4),M.envMap&&c.enable(5),M.normalMapObjectSpace&&c.enable(6),M.normalMapTangentSpace&&c.enable(7),M.clearcoat&&c.enable(8),M.iridescence&&c.enable(9),M.alphaTest&&c.enable(10),M.vertexColors&&c.enable(11),M.vertexAlphas&&c.enable(12),M.vertexUv1s&&c.enable(13),M.vertexUv2s&&c.enable(14),M.vertexUv3s&&c.enable(15),M.vertexTangents&&c.enable(16),M.anisotropy&&c.enable(17),M.alphaHash&&c.enable(18),M.batching&&c.enable(19),M.dispersion&&c.enable(20),M.batchingColor&&c.enable(21),M.gradientMap&&c.enable(22),x.push(c.mask),c.disableAll(),M.fog&&c.enable(0),M.useFog&&c.enable(1),M.flatShading&&c.enable(2),M.logarithmicDepthBuffer&&c.enable(3),M.reversedDepthBuffer&&c.enable(4),M.skinning&&c.enable(5),M.morphTargets&&c.enable(6),M.morphNormals&&c.enable(7),M.morphColors&&c.enable(8),M.premultipliedAlpha&&c.enable(9),M.shadowMapEnabled&&c.enable(10),M.doubleSided&&c.enable(11),M.flipSided&&c.enable(12),M.useDepthPacking&&c.enable(13),M.dithering&&c.enable(14),M.transmission&&c.enable(15),M.sheen&&c.enable(16),M.opaque&&c.enable(17),M.pointsUvs&&c.enable(18),M.decodeVideoTexture&&c.enable(19),M.decodeVideoTextureEmissive&&c.enable(20),M.alphaToCoverage&&c.enable(21),x.push(c.mask)}function C(x){const M=D[x.type];let U;if(M){const K=Ht[M];U=qa.clone(K.uniforms)}else U=x.uniforms;return U}function k(x,M){let U;for(let K=0,ie=m.length;K<ie;K++){const ee=m[K];if(ee.cacheKey===M){U=ee,++U.usedTimes;break}}return U===void 0&&(U=new td(e,M,x,o),m.push(U)),U}function I(x){if(--x.usedTimes===0){const M=m.indexOf(x);m[M]=m[m.length-1],m.pop(),x.destroy()}}function V(x){p.remove(x)}function $(){p.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:C,acquireProgram:k,releaseProgram:I,releaseShaderCache:V,programs:m,dispose:$}}function ad(){let e=new WeakMap;function n(s){return e.has(s)}function t(s){let c=e.get(s);return c===void 0&&(c={},e.set(s,c)),c}function i(s){e.delete(s)}function r(s,c,p){e.get(s)[c]=p}function o(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:o}}function sd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function oo(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function ao(){const e=[];let n=0;const t=[],i=[],r=[];function o(){n=0,t.length=0,i.length=0,r.length=0}function s(f,v,S,D,L,g){let d=e[n];return d===void 0?(d={id:f.id,object:f,geometry:v,material:S,groupOrder:D,renderOrder:f.renderOrder,z:L,group:g},e[n]=d):(d.id=f.id,d.object=f,d.geometry=v,d.material=S,d.groupOrder=D,d.renderOrder=f.renderOrder,d.z=L,d.group=g),n++,d}function c(f,v,S,D,L,g){const d=s(f,v,S,D,L,g);S.transmission>0?i.push(d):S.transparent===!0?r.push(d):t.push(d)}function p(f,v,S,D,L,g){const d=s(f,v,S,D,L,g);S.transmission>0?i.unshift(d):S.transparent===!0?r.unshift(d):t.unshift(d)}function h(f,v){t.length>1&&t.sort(f||sd),i.length>1&&i.sort(v||oo),r.length>1&&r.sort(v||oo)}function m(){for(let f=n,v=e.length;f<v;f++){const S=e[f];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:c,unshift:p,finish:m,sort:h}}function cd(){let e=new WeakMap;function n(i,r){const o=e.get(i);let s;return o===void 0?(s=new ao,e.set(i,[s])):r>=o.length?(s=new ao,o.push(s)):s=o[r],s}function t(){e=new WeakMap}return{get:n,dispose:t}}function ld(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new ke,color:new nt};break;case"SpotLight":t={position:new ke,direction:new ke,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ke,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ke,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new ke,halfWidth:new ke,halfHeight:new ke};break}return e[n.id]=t,t}}}function fd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let ud=0;function dd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function pd(e){const n=new ld,t=fd(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new ke);const r=new ke,o=new Kt,s=new Kt;function c(h){let m=0,f=0,v=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let S=0,D=0,L=0,g=0,d=0,N=0,y=0,C=0,k=0,I=0,V=0;h.sort(dd);for(let x=0,M=h.length;x<M;x++){const U=h[x],K=U.color,ie=U.intensity,ee=U.distance,oe=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)m+=K.r*ie,f+=K.g*ie,v+=K.b*ie;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(U.sh.coefficients[Q],ie);V++}else if(U.isDirectionalLight){const Q=n.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const he=U.shadow,q=t.get(U);q.shadowIntensity=he.intensity,q.shadowBias=he.bias,q.shadowNormalBias=he.normalBias,q.shadowRadius=he.radius,q.shadowMapSize=he.mapSize,i.directionalShadow[S]=q,i.directionalShadowMap[S]=oe,i.directionalShadowMatrix[S]=U.shadow.matrix,N++}i.directional[S]=Q,S++}else if(U.isSpotLight){const Q=n.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(K).multiplyScalar(ie),Q.distance=ee,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,i.spot[L]=Q;const he=U.shadow;if(U.map&&(i.spotLightMap[k]=U.map,k++,he.updateMatrices(U),U.castShadow&&I++),i.spotLightMatrix[L]=he.matrix,U.castShadow){const q=t.get(U);q.shadowIntensity=he.intensity,q.shadowBias=he.bias,q.shadowNormalBias=he.normalBias,q.shadowRadius=he.radius,q.shadowMapSize=he.mapSize,i.spotShadow[L]=q,i.spotShadowMap[L]=oe,C++}L++}else if(U.isRectAreaLight){const Q=n.get(U);Q.color.copy(K).multiplyScalar(ie),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),i.rectArea[g]=Q,g++}else if(U.isPointLight){const Q=n.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){const he=U.shadow,q=t.get(U);q.shadowIntensity=he.intensity,q.shadowBias=he.bias,q.shadowNormalBias=he.normalBias,q.shadowRadius=he.radius,q.shadowMapSize=he.mapSize,q.shadowCameraNear=he.camera.near,q.shadowCameraFar=he.camera.far,i.pointShadow[D]=q,i.pointShadowMap[D]=oe,i.pointShadowMatrix[D]=U.shadow.matrix,y++}i.point[D]=Q,D++}else if(U.isHemisphereLight){const Q=n.get(U);Q.skyColor.copy(U.color).multiplyScalar(ie),Q.groundColor.copy(U.groundColor).multiplyScalar(ie),i.hemi[d]=Q,d++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=f,i.ambient[2]=v;const $=i.hash;($.directionalLength!==S||$.pointLength!==D||$.spotLength!==L||$.rectAreaLength!==g||$.hemiLength!==d||$.numDirectionalShadows!==N||$.numPointShadows!==y||$.numSpotShadows!==C||$.numSpotMaps!==k||$.numLightProbes!==V)&&(i.directional.length=S,i.spot.length=L,i.rectArea.length=g,i.point.length=D,i.hemi.length=d,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=N,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=C+k-I,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=V,$.directionalLength=S,$.pointLength=D,$.spotLength=L,$.rectAreaLength=g,$.hemiLength=d,$.numDirectionalShadows=N,$.numPointShadows=y,$.numSpotShadows=C,$.numSpotMaps=k,$.numLightProbes=V,i.version=ud++)}function p(h,m){let f=0,v=0,S=0,D=0,L=0;const g=m.matrixWorldInverse;for(let d=0,N=h.length;d<N;d++){const y=h[d];if(y.isDirectionalLight){const C=i.directional[f];C.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(g),f++}else if(y.isSpotLight){const C=i.spot[S];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(g),S++}else if(y.isRectAreaLight){const C=i.rectArea[D];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),s.identity(),o.copy(y.matrixWorld),o.premultiply(g),s.extractRotation(o),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(s),C.halfHeight.applyMatrix4(s),D++}else if(y.isPointLight){const C=i.point[v];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),v++}else if(y.isHemisphereLight){const C=i.hemi[L];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(g),L++}}}return{setup:c,setupView:p,state:i}}function so(e){const n=new pd(e),t=[],i=[];function r(m){h.camera=m,t.length=0,i.length=0}function o(m){t.push(m)}function s(m){i.push(m)}function c(){n.setup(t)}function p(m){n.setupView(t,m)}const h={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:c,setupLightsView:p,pushLight:o,pushShadow:s}}function hd(e){let n=new WeakMap;function t(r,o=0){const s=n.get(r);let c;return s===void 0?(c=new so(e),n.set(r,[c])):o>=s.length?(c=new so(e),s.push(c)):c=s[o],c}function i(){n=new WeakMap}return{get:t,dispose:i}}const md=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_d=`uniform sampler2D shadow_pass;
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
}`;function gd(e,n,t){let i=new go;const r=new ct,o=new ct,s=new Mt,c=new Na({depthPacking:Oa}),p=new Fa,h={},m=t.maxTextureSize,f={[xn]:wt,[wt]:xn,[Gt]:Gt},v=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:md,fragmentShader:_d}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const D=new si;D.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new xt(D,v),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let d=this.type;this.render=function(I,V,$){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;const x=e.getRenderTarget(),M=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),K=e.state;K.setBlending(sn),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const ie=d!==Xt&&this.type===Xt,ee=d===Xt&&this.type!==Xt;for(let oe=0,Q=I.length;oe<Q;oe++){const he=I[oe],q=he.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const Te=q.getFrameExtents();if(r.multiply(Te),o.copy(q.mapSize),(r.x>m||r.y>m)&&(r.x>m&&(o.x=Math.floor(m/Te.x),r.x=o.x*Te.x,q.mapSize.x=o.x),r.y>m&&(o.y=Math.floor(m/Te.y),r.y=o.y*Te.y,q.mapSize.y=o.y)),q.map===null||ie===!0||ee===!0){const Ge=this.type!==Xt?{minFilter:an,magFilter:an}:{};q.map!==null&&q.map.dispose(),q.map=new Mn(r.x,r.y,Ge),q.map.texture.name=he.name+".shadowMap",q.camera.updateProjectionMatrix()}e.setRenderTarget(q.map),e.clear();const be=q.getViewportCount();for(let Ge=0;Ge<be;Ge++){const We=q.getViewport(Ge);s.set(o.x*We.x,o.y*We.y,o.x*We.z,o.y*We.w),K.viewport(s),q.updateMatrices(he,Ge),i=q.getFrustum(),C(V,$,q.camera,he,this.type)}q.isPointLightShadow!==!0&&this.type===Xt&&N(q,$),q.needsUpdate=!1}d=this.type,g.needsUpdate=!1,e.setRenderTarget(x,M,U)};function N(I,V){const $=n.update(L);v.defines.VSM_SAMPLES!==I.blurSamples&&(v.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Mn(r.x,r.y)),v.uniforms.shadow_pass.value=I.map.texture,v.uniforms.resolution.value=I.mapSize,v.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(V,null,$,v,L,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(V,null,$,S,L,null)}function y(I,V,$,x){let M=null;const U=$.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(U!==void 0)M=U;else if(M=$.isPointLight===!0?p:c,e.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){const K=M.uuid,ie=V.uuid;let ee=h[K];ee===void 0&&(ee={},h[K]=ee);let oe=ee[ie];oe===void 0&&(oe=M.clone(),ee[ie]=oe,V.addEventListener("dispose",k)),M=oe}if(M.visible=V.visible,M.wireframe=V.wireframe,x===Xt?M.side=V.shadowSide!==null?V.shadowSide:V.side:M.side=V.shadowSide!==null?V.shadowSide:f[V.side],M.alphaMap=V.alphaMap,M.alphaTest=V.alphaToCoverage===!0?.5:V.alphaTest,M.map=V.map,M.clipShadows=V.clipShadows,M.clippingPlanes=V.clippingPlanes,M.clipIntersection=V.clipIntersection,M.displacementMap=V.displacementMap,M.displacementScale=V.displacementScale,M.displacementBias=V.displacementBias,M.wireframeLinewidth=V.wireframeLinewidth,M.linewidth=V.linewidth,$.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const K=e.properties.get(M);K.light=$}return M}function C(I,V,$,x,M){if(I.visible===!1)return;if(I.layers.test(V.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===Xt)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld);const ie=n.update(I),ee=I.material;if(Array.isArray(ee)){const oe=ie.groups;for(let Q=0,he=oe.length;Q<he;Q++){const q=oe[Q],Te=ee[q.materialIndex];if(Te&&Te.visible){const be=y(I,Te,x,M);I.onBeforeShadow(e,I,V,$,ie,be,q),e.renderBufferDirect($,null,ie,be,I,q),I.onAfterShadow(e,I,V,$,ie,be,q)}}}else if(ee.visible){const oe=y(I,ee,x,M);I.onBeforeShadow(e,I,V,$,ie,oe,null),e.renderBufferDirect($,null,ie,oe,I,null),I.onAfterShadow(e,I,V,$,ie,oe,null)}}const K=I.children;for(let ie=0,ee=K.length;ie<ee;ie++)C(K[ie],V,$,x,M)}function k(I){I.target.removeEventListener("dispose",k);for(const $ in h){const x=h[$],M=I.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}const vd={[Fi]:Oi,[Ni]:Di,[Ii]:yi,[ni]:Ui,[Oi]:Fi,[Di]:Ni,[yi]:Ii,[Ui]:ni};function Ed(e,n){function t(){let P=!1;const fe=new Mt;let z=null;const Se=new Mt(0,0,0,0);return{setMask:function(se){z!==se&&!P&&(e.colorMask(se,se,se,se),z=se)},setLocked:function(se){P=se},setClear:function(se,J,xe,ze,rt){rt===!0&&(se*=ze,J*=ze,xe*=ze),fe.set(se,J,xe,ze),Se.equals(fe)===!1&&(e.clearColor(se,J,xe,ze),Se.copy(fe))},reset:function(){P=!1,z=null,Se.set(-1,0,0,0)}}}function i(){let P=!1,fe=!1,z=null,Se=null,se=null;return{setReversed:function(J){if(fe!==J){const xe=n.get("EXT_clip_control");J?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),fe=J;const ze=se;se=null,this.setClear(ze)}},getReversed:function(){return fe},setTest:function(J){J?te(e.DEPTH_TEST):Ee(e.DEPTH_TEST)},setMask:function(J){z!==J&&!P&&(e.depthMask(J),z=J)},setFunc:function(J){if(fe&&(J=vd[J]),Se!==J){switch(J){case Fi:e.depthFunc(e.NEVER);break;case Oi:e.depthFunc(e.ALWAYS);break;case Ni:e.depthFunc(e.LESS);break;case ni:e.depthFunc(e.LEQUAL);break;case Ii:e.depthFunc(e.EQUAL);break;case Ui:e.depthFunc(e.GEQUAL);break;case Di:e.depthFunc(e.GREATER);break;case yi:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Se=J}},setLocked:function(J){P=J},setClear:function(J){se!==J&&(fe&&(J=1-J),e.clearDepth(J),se=J)},reset:function(){P=!1,z=null,Se=null,se=null,fe=!1}}}function r(){let P=!1,fe=null,z=null,Se=null,se=null,J=null,xe=null,ze=null,rt=null;return{setTest:function(et){P||(et?te(e.STENCIL_TEST):Ee(e.STENCIL_TEST))},setMask:function(et){fe!==et&&!P&&(e.stencilMask(et),fe=et)},setFunc:function(et,Ut,Pt){(z!==et||Se!==Ut||se!==Pt)&&(e.stencilFunc(et,Ut,Pt),z=et,Se=Ut,se=Pt)},setOp:function(et,Ut,Pt){(J!==et||xe!==Ut||ze!==Pt)&&(e.stencilOp(et,Ut,Pt),J=et,xe=Ut,ze=Pt)},setLocked:function(et){P=et},setClear:function(et){rt!==et&&(e.clearStencil(et),rt=et)},reset:function(){P=!1,fe=null,z=null,Se=null,se=null,J=null,xe=null,ze=null,rt=null}}}const o=new t,s=new i,c=new r,p=new WeakMap,h=new WeakMap;let m={},f={},v=new WeakMap,S=[],D=null,L=!1,g=null,d=null,N=null,y=null,C=null,k=null,I=null,V=new nt(0,0,0),$=0,x=!1,M=null,U=null,K=null,ie=null,ee=null;const oe=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,he=0;const q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(q)[1]),Q=he>=1):q.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Q=he>=2);let Te=null,be={};const Ge=e.getParameter(e.SCISSOR_BOX),We=e.getParameter(e.VIEWPORT),Je=new Mt().fromArray(Ge),it=new Mt().fromArray(We);function Qe(P,fe,z,Se){const se=new Uint8Array(4),J=e.createTexture();e.bindTexture(P,J),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let xe=0;xe<z;xe++)P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY?e.texImage3D(fe,0,e.RGBA,1,1,Se,0,e.RGBA,e.UNSIGNED_BYTE,se):e.texImage2D(fe+xe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,se);return J}const W={};W[e.TEXTURE_2D]=Qe(e.TEXTURE_2D,e.TEXTURE_2D,1),W[e.TEXTURE_CUBE_MAP]=Qe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[e.TEXTURE_2D_ARRAY]=Qe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),W[e.TEXTURE_3D]=Qe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),te(e.DEPTH_TEST),s.setFunc(ni),Fe(!1),Ae(br),te(e.CULL_FACE),at(sn);function te(P){m[P]!==!0&&(e.enable(P),m[P]=!0)}function Ee(P){m[P]!==!1&&(e.disable(P),m[P]=!1)}function Ne(P,fe){return f[P]!==fe?(e.bindFramebuffer(P,fe),f[P]=fe,P===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=fe),P===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=fe),!0):!1}function Pe(P,fe){let z=S,Se=!1;if(P){z=v.get(fe),z===void 0&&(z=[],v.set(fe,z));const se=P.textures;if(z.length!==se.length||z[0]!==e.COLOR_ATTACHMENT0){for(let J=0,xe=se.length;J<xe;J++)z[J]=e.COLOR_ATTACHMENT0+J;z.length=se.length,Se=!0}}else z[0]!==e.BACK&&(z[0]=e.BACK,Se=!0);Se&&e.drawBuffers(z)}function Ye(P){return D!==P?(e.useProgram(P),D=P,!0):!1}const mt={[Cn]:e.FUNC_ADD,[da]:e.FUNC_SUBTRACT,[ua]:e.FUNC_REVERSE_SUBTRACT};mt[ms]=e.MIN,mt[_s]=e.MAX;const w={[Ca]:e.ZERO,[ba]:e.ONE,[Ra]:e.SRC_COLOR,[Aa]:e.SRC_ALPHA,[xa]:e.SRC_ALPHA_SATURATE,[Ma]:e.DST_COLOR,[Ta]:e.DST_ALPHA,[Sa]:e.ONE_MINUS_SRC_COLOR,[Ea]:e.ONE_MINUS_SRC_ALPHA,[va]:e.ONE_MINUS_DST_COLOR,[ga]:e.ONE_MINUS_DST_ALPHA,[_a]:e.CONSTANT_COLOR,[ma]:e.ONE_MINUS_CONSTANT_COLOR,[ha]:e.CONSTANT_ALPHA,[pa]:e.ONE_MINUS_CONSTANT_ALPHA};function at(P,fe,z,Se,se,J,xe,ze,rt,et){if(P===sn){L===!0&&(Ee(e.BLEND),L=!1);return}if(L===!1&&(te(e.BLEND),L=!0),P!==Ka){if(P!==g||et!==x){if((d!==Cn||C!==Cn)&&(e.blendEquation(e.FUNC_ADD),d=Cn,C=Cn),et)switch(P){case Jn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Pr:e.blendFunc(e.ONE,e.ONE);break;case wr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Cr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Jn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Pr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case wr:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}N=null,y=null,k=null,I=null,V.set(0,0,0),$=0,g=P,x=et}return}se=se||fe,J=J||z,xe=xe||Se,(fe!==d||se!==C)&&(e.blendEquationSeparate(mt[fe],mt[se]),d=fe,C=se),(z!==N||Se!==y||J!==k||xe!==I)&&(e.blendFuncSeparate(w[z],w[Se],w[J],w[xe]),N=z,y=Se,k=J,I=xe),(ze.equals(V)===!1||rt!==$)&&(e.blendColor(ze.r,ze.g,ze.b,rt),V.copy(ze),$=rt),g=P,x=!1}function Ve(P,fe){P.side===Gt?Ee(e.CULL_FACE):te(e.CULL_FACE);let z=P.side===wt;fe&&(z=!z),Fe(z),P.blending===Jn&&P.transparent===!1?at(sn):at(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),s.setFunc(P.depthFunc),s.setTest(P.depthTest),s.setMask(P.depthWrite),o.setMask(P.colorWrite);const Se=P.stencilWrite;c.setTest(Se),Se&&(c.setMask(P.stencilWriteMask),c.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),c.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Me(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):Ee(e.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(P){M!==P&&(P?e.frontFace(e.CW):e.frontFace(e.CCW),M=P)}function Ae(P){P!==Wa?(te(e.CULL_FACE),P!==U&&(P===br?e.cullFace(e.BACK):P===Xa?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ee(e.CULL_FACE),U=P}function st(P){P!==K&&(Q&&e.lineWidth(P),K=P)}function Me(P,fe,z){P?(te(e.POLYGON_OFFSET_FILL),(ie!==fe||ee!==z)&&(e.polygonOffset(fe,z),ie=fe,ee=z)):Ee(e.POLYGON_OFFSET_FILL)}function Xe(P){P?te(e.SCISSOR_TEST):Ee(e.SCISSOR_TEST)}function _t(P){P===void 0&&(P=e.TEXTURE0+oe-1),Te!==P&&(e.activeTexture(P),Te=P)}function dt(P,fe,z){z===void 0&&(Te===null?z=e.TEXTURE0+oe-1:z=Te);let Se=be[z];Se===void 0&&(Se={type:void 0,texture:void 0},be[z]=Se),(Se.type!==P||Se.texture!==fe)&&(Te!==z&&(e.activeTexture(z),Te=z),e.bindTexture(P,fe||W[P]),Se.type=P,Se.texture=fe)}function b(){const P=be[Te];P!==void 0&&P.type!==void 0&&(e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _(){try{e.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function H(){try{e.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{e.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function re(){try{e.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Le(){try{e.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ue(){try{e.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ce(){try{e.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ye(){try{e.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function le(){try{e.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function me(P){Je.equals(P)===!1&&(e.scissor(P.x,P.y,P.z,P.w),Je.copy(P))}function Re(P){it.equals(P)===!1&&(e.viewport(P.x,P.y,P.z,P.w),it.copy(P))}function we(P,fe){let z=h.get(fe);z===void 0&&(z=new WeakMap,h.set(fe,z));let Se=z.get(P);Se===void 0&&(Se=e.getUniformBlockIndex(fe,P.name),z.set(P,Se))}function _e(P,fe){const Se=h.get(fe).get(P);p.get(fe)!==Se&&(e.uniformBlockBinding(fe,Se,P.__bindingPointIndex),p.set(fe,Se))}function De(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),m={},Te=null,be={},f={},v=new WeakMap,S=[],D=null,L=!1,g=null,d=null,N=null,y=null,C=null,k=null,I=null,V=new nt(0,0,0),$=0,x=!1,M=null,U=null,K=null,ie=null,ee=null,Je.set(0,0,e.canvas.width,e.canvas.height),it.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:te,disable:Ee,bindFramebuffer:Ne,drawBuffers:Pe,useProgram:Ye,setBlending:at,setMaterial:Ve,setFlipSided:Fe,setCullFace:Ae,setLineWidth:st,setPolygonOffset:Me,setScissorTest:Xe,activeTexture:_t,bindTexture:dt,unbindTexture:b,compressedTexImage2D:_,compressedTexImage3D:H,texImage2D:ye,texImage3D:le,updateUBOMapping:we,uniformBlockBinding:_e,texStorage2D:ue,texStorage3D:Ce,texSubImage2D:j,texSubImage3D:re,compressedTexSubImage2D:Y,compressedTexSubImage3D:Le,scissor:me,viewport:Re,reset:De}}function Sd(e,n,t,i,r,o,s){const c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ct,m=new WeakMap;let f;const v=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function D(b,_){return S?new OffscreenCanvas(b,_):us("canvas")}function L(b,_,H){let j=1;const re=dt(b);if((re.width>H||re.height>H)&&(j=H/Math.max(re.width,re.height)),j<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const Y=Math.floor(j*re.width),Le=Math.floor(j*re.height);f===void 0&&(f=D(Y,Le));const ue=_?D(Y,Le):f;return ue.width=Y,ue.height=Le,ue.getContext("2d").drawImage(b,0,0,Y,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Y+"x"+Le+")."),ue}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),b;return b}function g(b){return b.generateMipmaps}function d(b){e.generateMipmap(b)}function N(b){return b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?e.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(b,_,H,j,re=!1){if(b!==null){if(e[b]!==void 0)return e[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Y=_;if(_===e.RED&&(H===e.FLOAT&&(Y=e.R32F),H===e.HALF_FLOAT&&(Y=e.R16F),H===e.UNSIGNED_BYTE&&(Y=e.R8)),_===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(Y=e.R8UI),H===e.UNSIGNED_SHORT&&(Y=e.R16UI),H===e.UNSIGNED_INT&&(Y=e.R32UI),H===e.BYTE&&(Y=e.R8I),H===e.SHORT&&(Y=e.R16I),H===e.INT&&(Y=e.R32I)),_===e.RG&&(H===e.FLOAT&&(Y=e.RG32F),H===e.HALF_FLOAT&&(Y=e.RG16F),H===e.UNSIGNED_BYTE&&(Y=e.RG8)),_===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(Y=e.RG8UI),H===e.UNSIGNED_SHORT&&(Y=e.RG16UI),H===e.UNSIGNED_INT&&(Y=e.RG32UI),H===e.BYTE&&(Y=e.RG8I),H===e.SHORT&&(Y=e.RG16I),H===e.INT&&(Y=e.RG32I)),_===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),H===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),H===e.UNSIGNED_INT&&(Y=e.RGB32UI),H===e.BYTE&&(Y=e.RGB8I),H===e.SHORT&&(Y=e.RGB16I),H===e.INT&&(Y=e.RGB32I)),_===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),H===e.UNSIGNED_INT&&(Y=e.RGBA32UI),H===e.BYTE&&(Y=e.RGBA8I),H===e.SHORT&&(Y=e.RGBA16I),H===e.INT&&(Y=e.RGBA32I)),_===e.RGB&&(H===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),H===e.UNSIGNED_INT_10F_11F_11F_REV&&(Y=e.R11F_G11F_B10F)),_===e.RGBA){const Le=re?Oo:ht.getTransfer(j);H===e.FLOAT&&(Y=e.RGBA32F),H===e.HALF_FLOAT&&(Y=e.RGBA16F),H===e.UNSIGNED_BYTE&&(Y=Le===ft?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&n.get("EXT_color_buffer_float"),Y}function C(b,_){let H;return b?_===null||_===On||_===Nn?H=e.DEPTH24_STENCIL8:_===kt?H=e.DEPTH32F_STENCIL8:_===ri&&(H=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===On||_===Nn?H=e.DEPTH_COMPONENT24:_===kt?H=e.DEPTH_COMPONENT32F:_===ri&&(H=e.DEPTH_COMPONENT16),H}function k(b,_){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==an&&b.minFilter!==Ot?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function I(b){const _=b.target;_.removeEventListener("dispose",I),$(_),_.isVideoTexture&&m.delete(_)}function V(b){const _=b.target;_.removeEventListener("dispose",V),M(_)}function $(b){const _=i.get(b);if(_.__webglInit===void 0)return;const H=b.source,j=v.get(H);if(j){const re=j[_.__cacheKey];re.usedTimes--,re.usedTimes===0&&x(b),Object.keys(j).length===0&&v.delete(H)}i.remove(b)}function x(b){const _=i.get(b);e.deleteTexture(_.__webglTexture);const H=b.source,j=v.get(H);delete j[_.__cacheKey],s.memory.textures--}function M(b){const _=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let re=0;re<_.__webglFramebuffer[j].length;re++)e.deleteFramebuffer(_.__webglFramebuffer[j][re]);else e.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)e.deleteFramebuffer(_.__webglFramebuffer[j]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&e.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const H=b.textures;for(let j=0,re=H.length;j<re;j++){const Y=i.get(H[j]);Y.__webglTexture&&(e.deleteTexture(Y.__webglTexture),s.memory.textures--),i.remove(H[j])}i.remove(b)}let U=0;function K(){U=0}function ie(){const b=U;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),U+=1,b}function ee(b){const _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function oe(b,_){const H=i.get(b);if(b.isVideoTexture&&Xe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&H.__version!==b.version){const j=b.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(H,b,_);return}}else b.isExternalTexture&&(H.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+_)}function Q(b,_){const H=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&H.__version!==b.version){W(H,b,_);return}t.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+_)}function he(b,_){const H=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&H.__version!==b.version){W(H,b,_);return}t.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+_)}function q(b,_){const H=i.get(b);if(b.version>0&&H.__version!==b.version){te(H,b,_);return}t.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+_)}const Te={[ii]:e.REPEAT,[So]:e.CLAMP_TO_EDGE,[Eo]:e.MIRRORED_REPEAT},be={[an]:e.NEAREST,[To]:e.NEAREST_MIPMAP_NEAREST,[Pn]:e.NEAREST_MIPMAP_LINEAR,[Ot]:e.LINEAR,[Qn]:e.LINEAR_MIPMAP_NEAREST,[on]:e.LINEAR_MIPMAP_LINEAR},Ge={[Ia]:e.NEVER,[Ua]:e.ALWAYS,[Da]:e.LESS,[Mo]:e.LEQUAL,[ya]:e.EQUAL,[La]:e.GEQUAL,[Pa]:e.GREATER,[wa]:e.NOTEQUAL};function We(b,_){if(_.type===kt&&n.has("OES_texture_float_linear")===!1&&(_.magFilter===Ot||_.magFilter===Qn||_.magFilter===Pn||_.magFilter===on||_.minFilter===Ot||_.minFilter===Qn||_.minFilter===Pn||_.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(b,e.TEXTURE_WRAP_S,Te[_.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,Te[_.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,Te[_.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,be[_.magFilter]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,be[_.minFilter]),_.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,Ge[_.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===an||_.minFilter!==Pn&&_.minFilter!==on||_.type===kt&&n.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const H=n.get("EXT_texture_filter_anisotropic");e.texParameterf(b,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Je(b,_){let H=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",I));const j=_.source;let re=v.get(j);re===void 0&&(re={},v.set(j,re));const Y=ee(_);if(Y!==b.__cacheKey){re[Y]===void 0&&(re[Y]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,H=!0),re[Y].usedTimes++;const Le=re[b.__cacheKey];Le!==void 0&&(re[b.__cacheKey].usedTimes--,Le.usedTimes===0&&x(_)),b.__cacheKey=Y,b.__webglTexture=re[Y].texture}return H}function it(b,_,H){return Math.floor(Math.floor(b/H)/_)}function Qe(b,_,H,j){const Y=b.updateRanges;if(Y.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,_.width,_.height,H,j,_.data);else{Y.sort((le,me)=>le.start-me.start);let Le=0;for(let le=1;le<Y.length;le++){const me=Y[Le],Re=Y[le],we=me.start+me.count,_e=it(Re.start,_.width,4),De=it(me.start,_.width,4);Re.start<=we+1&&_e===De&&it(Re.start+Re.count-1,_.width,4)===_e?me.count=Math.max(me.count,Re.start+Re.count-me.start):(++Le,Y[Le]=Re)}Y.length=Le+1;const ue=e.getParameter(e.UNPACK_ROW_LENGTH),Ce=e.getParameter(e.UNPACK_SKIP_PIXELS),ye=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,_.width);for(let le=0,me=Y.length;le<me;le++){const Re=Y[le],we=Math.floor(Re.start/4),_e=Math.ceil(Re.count/4),De=we%_.width,P=Math.floor(we/_.width),fe=_e,z=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,De),e.pixelStorei(e.UNPACK_SKIP_ROWS,P),t.texSubImage2D(e.TEXTURE_2D,0,De,P,fe,z,H,j,_.data)}b.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ue),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ce),e.pixelStorei(e.UNPACK_SKIP_ROWS,ye)}}function W(b,_,H){let j=e.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=e.TEXTURE_3D);const re=Je(b,_),Y=_.source;t.bindTexture(j,b.__webglTexture,e.TEXTURE0+H);const Le=i.get(Y);if(Y.version!==Le.__version||re===!0){t.activeTexture(e.TEXTURE0+H);const ue=ht.getPrimaries(ht.workingColorSpace),Ce=_.colorSpace===pn?null:ht.getPrimaries(_.colorSpace),ye=_.colorSpace===pn||ue===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let le=L(_.image,!1,r.maxTextureSize);le=_t(_,le);const me=o.convert(_.format,_.colorSpace),Re=o.convert(_.type);let we=y(_.internalFormat,me,Re,_.colorSpace,_.isVideoTexture);We(j,_);let _e;const De=_.mipmaps,P=_.isVideoTexture!==!0,fe=Le.__version===void 0||re===!0,z=Y.dataReady,Se=k(_,le);if(_.isDepthTexture)we=C(_.format===ti,_.type),fe&&(P?t.texStorage2D(e.TEXTURE_2D,1,we,le.width,le.height):t.texImage2D(e.TEXTURE_2D,0,we,le.width,le.height,0,me,Re,null));else if(_.isDataTexture)if(De.length>0){P&&fe&&t.texStorage2D(e.TEXTURE_2D,Se,we,De[0].width,De[0].height);for(let se=0,J=De.length;se<J;se++)_e=De[se],P?z&&t.texSubImage2D(e.TEXTURE_2D,se,0,0,_e.width,_e.height,me,Re,_e.data):t.texImage2D(e.TEXTURE_2D,se,we,_e.width,_e.height,0,me,Re,_e.data);_.generateMipmaps=!1}else P?(fe&&t.texStorage2D(e.TEXTURE_2D,Se,we,le.width,le.height),z&&Qe(_,le,me,Re)):t.texImage2D(e.TEXTURE_2D,0,we,le.width,le.height,0,me,Re,le.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){P&&fe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Se,we,De[0].width,De[0].height,le.depth);for(let se=0,J=De.length;se<J;se++)if(_e=De[se],_.format!==At)if(me!==null)if(P){if(z)if(_.layerUpdates.size>0){const xe=yr(_e.width,_e.height,_.format,_.type);for(const ze of _.layerUpdates){const rt=_e.data.subarray(ze*xe/_e.data.BYTES_PER_ELEMENT,(ze+1)*xe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,ze,_e.width,_e.height,1,me,rt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,_e.width,_e.height,le.depth,me,_e.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,se,we,_e.width,_e.height,le.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?z&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,_e.width,_e.height,le.depth,me,Re,_e.data):t.texImage3D(e.TEXTURE_2D_ARRAY,se,we,_e.width,_e.height,le.depth,0,me,Re,_e.data)}else{P&&fe&&t.texStorage2D(e.TEXTURE_2D,Se,we,De[0].width,De[0].height);for(let se=0,J=De.length;se<J;se++)_e=De[se],_.format!==At?me!==null?P?z&&t.compressedTexSubImage2D(e.TEXTURE_2D,se,0,0,_e.width,_e.height,me,_e.data):t.compressedTexImage2D(e.TEXTURE_2D,se,we,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?z&&t.texSubImage2D(e.TEXTURE_2D,se,0,0,_e.width,_e.height,me,Re,_e.data):t.texImage2D(e.TEXTURE_2D,se,we,_e.width,_e.height,0,me,Re,_e.data)}else if(_.isDataArrayTexture)if(P){if(fe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Se,we,le.width,le.height,le.depth),z)if(_.layerUpdates.size>0){const se=yr(le.width,le.height,_.format,_.type);for(const J of _.layerUpdates){const xe=le.data.subarray(J*se/le.data.BYTES_PER_ELEMENT,(J+1)*se/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,J,le.width,le.height,1,me,Re,xe)}_.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,me,Re,le.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,we,le.width,le.height,le.depth,0,me,Re,le.data);else if(_.isData3DTexture)P?(fe&&t.texStorage3D(e.TEXTURE_3D,Se,we,le.width,le.height,le.depth),z&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,me,Re,le.data)):t.texImage3D(e.TEXTURE_3D,0,we,le.width,le.height,le.depth,0,me,Re,le.data);else if(_.isFramebufferTexture){if(fe)if(P)t.texStorage2D(e.TEXTURE_2D,Se,we,le.width,le.height);else{let se=le.width,J=le.height;for(let xe=0;xe<Se;xe++)t.texImage2D(e.TEXTURE_2D,xe,we,se,J,0,me,Re,null),se>>=1,J>>=1}}else if(De.length>0){if(P&&fe){const se=dt(De[0]);t.texStorage2D(e.TEXTURE_2D,Se,we,se.width,se.height)}for(let se=0,J=De.length;se<J;se++)_e=De[se],P?z&&t.texSubImage2D(e.TEXTURE_2D,se,0,0,me,Re,_e):t.texImage2D(e.TEXTURE_2D,se,we,me,Re,_e);_.generateMipmaps=!1}else if(P){if(fe){const se=dt(le);t.texStorage2D(e.TEXTURE_2D,Se,we,se.width,se.height)}z&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,me,Re,le)}else t.texImage2D(e.TEXTURE_2D,0,we,me,Re,le);g(_)&&d(j),Le.__version=Y.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function te(b,_,H){if(_.image.length!==6)return;const j=Je(b,_),re=_.source;t.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+H);const Y=i.get(re);if(re.version!==Y.__version||j===!0){t.activeTexture(e.TEXTURE0+H);const Le=ht.getPrimaries(ht.workingColorSpace),ue=_.colorSpace===pn?null:ht.getPrimaries(_.colorSpace),Ce=_.colorSpace===pn||Le===ue?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const ye=_.isCompressedTexture||_.image[0].isCompressedTexture,le=_.image[0]&&_.image[0].isDataTexture,me=[];for(let J=0;J<6;J++)!ye&&!le?me[J]=L(_.image[J],!0,r.maxCubemapSize):me[J]=le?_.image[J].image:_.image[J],me[J]=_t(_,me[J]);const Re=me[0],we=o.convert(_.format,_.colorSpace),_e=o.convert(_.type),De=y(_.internalFormat,we,_e,_.colorSpace),P=_.isVideoTexture!==!0,fe=Y.__version===void 0||j===!0,z=re.dataReady;let Se=k(_,Re);We(e.TEXTURE_CUBE_MAP,_);let se;if(ye){P&&fe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Se,De,Re.width,Re.height);for(let J=0;J<6;J++){se=me[J].mipmaps;for(let xe=0;xe<se.length;xe++){const ze=se[xe];_.format!==At?we!==null?P?z&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,0,0,ze.width,ze.height,we,ze.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,De,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?z&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,0,0,ze.width,ze.height,we,_e,ze.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,De,ze.width,ze.height,0,we,_e,ze.data)}}}else{if(se=_.mipmaps,P&&fe){se.length>0&&Se++;const J=dt(me[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Se,De,J.width,J.height)}for(let J=0;J<6;J++)if(le){P?z&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,me[J].width,me[J].height,we,_e,me[J].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,De,me[J].width,me[J].height,0,we,_e,me[J].data);for(let xe=0;xe<se.length;xe++){const rt=se[xe].image[J].image;P?z&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,0,0,rt.width,rt.height,we,_e,rt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,De,rt.width,rt.height,0,we,_e,rt.data)}}else{P?z&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,we,_e,me[J]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,De,we,_e,me[J]);for(let xe=0;xe<se.length;xe++){const ze=se[xe];P?z&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,0,0,we,_e,ze.image[J]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,De,we,_e,ze.image[J])}}}g(_)&&d(e.TEXTURE_CUBE_MAP),Y.__version=re.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function Ee(b,_,H,j,re,Y){const Le=o.convert(H.format,H.colorSpace),ue=o.convert(H.type),Ce=y(H.internalFormat,Le,ue,H.colorSpace),ye=i.get(_),le=i.get(H);if(le.__renderTarget=_,!ye.__hasExternalTextures){const me=Math.max(1,_.width>>Y),Re=Math.max(1,_.height>>Y);re===e.TEXTURE_3D||re===e.TEXTURE_2D_ARRAY?t.texImage3D(re,Y,Ce,me,Re,_.depth,0,Le,ue,null):t.texImage2D(re,Y,Ce,me,Re,0,Le,ue,null)}t.bindFramebuffer(e.FRAMEBUFFER,b),Me(_)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,re,le.__webglTexture,0,st(_)):(re===e.TEXTURE_2D||re>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,re,le.__webglTexture,Y),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ne(b,_,H){if(e.bindRenderbuffer(e.RENDERBUFFER,b),_.depthBuffer){const j=_.depthTexture,re=j&&j.isDepthTexture?j.type:null,Y=C(_.stencilBuffer,re),Le=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=st(_);Me(_)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue,Y,_.width,_.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,Y,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,Y,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Le,e.RENDERBUFFER,b)}else{const j=_.textures;for(let re=0;re<j.length;re++){const Y=j[re],Le=o.convert(Y.format,Y.colorSpace),ue=o.convert(Y.type),Ce=y(Y.internalFormat,Le,ue,Y.colorSpace),ye=st(_);H&&Me(_)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye,Ce,_.width,_.height):Me(_)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye,Ce,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,Ce,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Pe(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(_.depthTexture);j.__renderTarget=_,(!j.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),oe(_.depthTexture,0);const re=j.__webglTexture,Y=st(_);if(_.depthTexture.format===Ki)Me(_)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,re,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,re,0);else if(_.depthTexture.format===ti)Me(_)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,re,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Ye(b){const _=i.get(b),H=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){const j=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),j){const re=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,j.removeEventListener("dispose",re)};j.addEventListener("dispose",re),_.__depthDisposeCallback=re}_.__boundDepthTexture=j}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const j=b.texture.mipmaps;j&&j.length>0?Pe(_.__webglFramebuffer[0],b):Pe(_.__webglFramebuffer,b)}else if(H){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]===void 0)_.__webglDepthbuffer[j]=e.createRenderbuffer(),Ne(_.__webglDepthbuffer[j],b,!1);else{const re=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,Y)}}else{const j=b.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),Ne(_.__webglDepthbuffer,b,!1);else{const re=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,Y)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function mt(b,_,H){const j=i.get(b);_!==void 0&&Ee(j.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&Ye(b)}function w(b){const _=b.texture,H=i.get(b),j=i.get(_);b.addEventListener("dispose",V);const re=b.textures,Y=b.isWebGLCubeRenderTarget===!0,Le=re.length>1;if(Le||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=_.version,s.memory.textures++),Y){H.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer[ue]=[];for(let Ce=0;Ce<_.mipmaps.length;Ce++)H.__webglFramebuffer[ue][Ce]=e.createFramebuffer()}else H.__webglFramebuffer[ue]=e.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer=[];for(let ue=0;ue<_.mipmaps.length;ue++)H.__webglFramebuffer[ue]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(Le)for(let ue=0,Ce=re.length;ue<Ce;ue++){const ye=i.get(re[ue]);ye.__webglTexture===void 0&&(ye.__webglTexture=e.createTexture(),s.memory.textures++)}if(b.samples>0&&Me(b)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ue=0;ue<re.length;ue++){const Ce=re[ue];H.__webglColorRenderbuffer[ue]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[ue]);const ye=o.convert(Ce.format,Ce.colorSpace),le=o.convert(Ce.type),me=y(Ce.internalFormat,ye,le,Ce.colorSpace,b.isXRRenderTarget===!0),Re=st(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,Re,me,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,H.__webglColorRenderbuffer[ue])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),Ne(H.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){t.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),We(e.TEXTURE_CUBE_MAP,_);for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)Ee(H.__webglFramebuffer[ue][Ce],b,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce);else Ee(H.__webglFramebuffer[ue],b,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(_)&&d(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ue=0,Ce=re.length;ue<Ce;ue++){const ye=re[ue],le=i.get(ye);let me=e.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(me=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(me,le.__webglTexture),We(me,ye),Ee(H.__webglFramebuffer,b,ye,e.COLOR_ATTACHMENT0+ue,me,0),g(ye)&&d(me)}t.unbindTexture()}else{let ue=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ue=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ue,j.__webglTexture),We(ue,_),_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)Ee(H.__webglFramebuffer[Ce],b,_,e.COLOR_ATTACHMENT0,ue,Ce);else Ee(H.__webglFramebuffer,b,_,e.COLOR_ATTACHMENT0,ue,0);g(_)&&d(ue),t.unbindTexture()}b.depthBuffer&&Ye(b)}function at(b){const _=b.textures;for(let H=0,j=_.length;H<j;H++){const re=_[H];if(g(re)){const Y=N(b),Le=i.get(re).__webglTexture;t.bindTexture(Y,Le),d(Y),t.unbindTexture()}}}const Ve=[],Fe=[];function Ae(b){if(b.samples>0){if(Me(b)===!1){const _=b.textures,H=b.width,j=b.height;let re=e.COLOR_BUFFER_BIT;const Y=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Le=i.get(b),ue=_.length>1;if(ue)for(let ye=0;ye<_.length;ye++)t.bindFramebuffer(e.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);const Ce=b.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let ye=0;ye<_.length;ye++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(re|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(re|=e.STENCIL_BUFFER_BIT)),ue){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Le.__webglColorRenderbuffer[ye]);const le=i.get(_[ye]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,le,0)}e.blitFramebuffer(0,0,H,j,0,0,H,j,re,e.NEAREST),p===!0&&(Ve.length=0,Fe.length=0,Ve.push(e.COLOR_ATTACHMENT0+ye),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Ve.push(Y),Fe.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Fe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ue)for(let ye=0;ye<_.length;ye++){t.bindFramebuffer(e.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,Le.__webglColorRenderbuffer[ye]);const le=i.get(_[ye]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,le,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&p){const _=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function st(b){return Math.min(r.maxSamples,b.samples)}function Me(b){const _=i.get(b);return b.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Xe(b){const _=s.render.frame;m.get(b)!==_&&(m.set(b,_),b.update())}function _t(b,_){const H=b.colorSpace,j=b.format,re=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||H!==vt&&H!==pn&&(ht.getTransfer(H)===ft?(j!==At||re!==cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),_}function dt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(h.width=b.naturalWidth||b.width,h.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(h.width=b.displayWidth,h.height=b.displayHeight):(h.width=b.width,h.height=b.height),h}this.allocateTextureUnit=ie,this.resetTextureUnits=K,this.setTexture2D=oe,this.setTexture2DArray=Q,this.setTexture3D=he,this.setTextureCube=q,this.rebindTextures=mt,this.setupRenderTarget=w,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Me}function Td(e,n){function t(i,r=pn){let o;const s=ht.getTransfer(r);if(i===cn)return e.UNSIGNED_BYTE;if(i===Ro)return e.UNSIGNED_SHORT_4_4_4_4;if(i===bo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ba)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ha)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ga)return e.BYTE;if(i===ka)return e.SHORT;if(i===ri)return e.UNSIGNED_SHORT;if(i===Po)return e.INT;if(i===On)return e.UNSIGNED_INT;if(i===kt)return e.FLOAT;if(i===Zt)return e.HALF_FLOAT;if(i===Va)return e.ALPHA;if(i===za)return e.RGB;if(i===At)return e.RGBA;if(i===Ki)return e.DEPTH_COMPONENT;if(i===ti)return e.DEPTH_STENCIL;if(i===Ln)return e.RED;if(i===Lo)return e.RED_INTEGER;if(i===hn)return e.RG;if(i===yo)return e.RG_INTEGER;if(i===Do)return e.RGBA_INTEGER;if(i===di||i===pi||i===hi||i===mi)if(s===ft)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===di)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pi)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hi)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mi)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===di)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pi)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hi)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mi)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qi||i===Ji||i===er||i===tr)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Qi)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ji)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===er)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nr||i===ir||i===rr)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(i===nr||i===ir)return s===ft?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===rr)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===or||i===ar||i===sr||i===cr||i===lr||i===fr||i===ur||i===dr||i===pr||i===hr||i===mr||i===_r||i===gr||i===vr)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(i===or)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ar)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sr)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cr)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lr)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fr)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ur)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dr)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pr)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hr)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mr)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_r)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gr)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vr)return s===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Er||i===Sr||i===Tr)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(i===Er)return s===ft?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mr||i===xr||i===Ar||i===Rr)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(i===Mr)return o.COMPRESSED_RED_RGTC1_EXT;if(i===xr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ar)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Nn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Md=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xd=`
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

}`;class Ad{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Co(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new ln({vertexShader:Md,fragmentShader:xd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new wo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rd extends ca{constructor(n,t){super();const i=this;let r=null,o=1,s=null,c="local-floor",p=1,h=null,m=null,f=null,v=null,S=null,D=null;const L=typeof XRWebGLBinding<"u",g=new Ad,d={},N=t.getContextAttributes();let y=null,C=null;const k=[],I=[],V=new ct;let $=null;const x=new Dn;x.viewport=new Mt;const M=new Dn;M.viewport=new Mt;const U=[x,M],K=new la;let ie=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let te=k[W];return te===void 0&&(te=new ui,k[W]=te),te.getTargetRaySpace()},this.getControllerGrip=function(W){let te=k[W];return te===void 0&&(te=new ui,k[W]=te),te.getGripSpace()},this.getHand=function(W){let te=k[W];return te===void 0&&(te=new ui,k[W]=te),te.getHandSpace()};function oe(W){const te=I.indexOf(W.inputSource);if(te===-1)return;const Ee=k[te];Ee!==void 0&&(Ee.update(W.inputSource,W.frame,h||s),Ee.dispatchEvent({type:W.type,data:W.inputSource}))}function Q(){r.removeEventListener("select",oe),r.removeEventListener("selectstart",oe),r.removeEventListener("selectend",oe),r.removeEventListener("squeeze",oe),r.removeEventListener("squeezestart",oe),r.removeEventListener("squeezeend",oe),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",he);for(let W=0;W<k.length;W++){const te=I[W];te!==null&&(I[W]=null,k[W].disconnect(te))}ie=null,ee=null,g.reset();for(const W in d)delete d[W];n.setRenderTarget(y),S=null,v=null,f=null,r=null,C=null,Qe.stop(),i.isPresenting=!1,n.setPixelRatio($),n.setSize(V.width,V.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){c=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||s},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return f===null&&L&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return D},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(y=n.getRenderTarget(),r.addEventListener("select",oe),r.addEventListener("selectstart",oe),r.addEventListener("selectend",oe),r.addEventListener("squeeze",oe),r.addEventListener("squeezestart",oe),r.addEventListener("squeezeend",oe),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",he),N.xrCompatible!==!0&&await t.makeXRCompatible(),$=n.getPixelRatio(),n.getSize(V),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ne=null,Pe=null;N.depth&&(Pe=N.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=N.stencil?ti:Ki,Ne=N.stencil?Nn:On);const Ye={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:o};f=this.getBinding(),v=f.createProjectionLayer(Ye),r.updateRenderState({layers:[v]}),n.setPixelRatio(1),n.setSize(v.textureWidth,v.textureHeight,!1),C=new Mn(v.textureWidth,v.textureHeight,{format:At,type:cn,depthTexture:new vo(v.textureWidth,v.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:N.stencil,colorSpace:n.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const Ee={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:o};S=new XRWebGLLayer(r,t,Ee),r.updateRenderState({baseLayer:S}),n.setPixelRatio(1),n.setSize(S.framebufferWidth,S.framebufferHeight,!1),C=new Mn(S.framebufferWidth,S.framebufferHeight,{format:At,type:cn,colorSpace:n.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),h=null,s=await r.requestReferenceSpace(c),Qe.setContext(r),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function he(W){for(let te=0;te<W.removed.length;te++){const Ee=W.removed[te],Ne=I.indexOf(Ee);Ne>=0&&(I[Ne]=null,k[Ne].disconnect(Ee))}for(let te=0;te<W.added.length;te++){const Ee=W.added[te];let Ne=I.indexOf(Ee);if(Ne===-1){for(let Ye=0;Ye<k.length;Ye++)if(Ye>=I.length){I.push(Ee),Ne=Ye;break}else if(I[Ye]===null){I[Ye]=Ee,Ne=Ye;break}if(Ne===-1)break}const Pe=k[Ne];Pe&&Pe.connect(Ee)}}const q=new ke,Te=new ke;function be(W,te,Ee){q.setFromMatrixPosition(te.matrixWorld),Te.setFromMatrixPosition(Ee.matrixWorld);const Ne=q.distanceTo(Te),Pe=te.projectionMatrix.elements,Ye=Ee.projectionMatrix.elements,mt=Pe[14]/(Pe[10]-1),w=Pe[14]/(Pe[10]+1),at=(Pe[9]+1)/Pe[5],Ve=(Pe[9]-1)/Pe[5],Fe=(Pe[8]-1)/Pe[0],Ae=(Ye[8]+1)/Ye[0],st=mt*Fe,Me=mt*Ae,Xe=Ne/(-Fe+Ae),_t=Xe*-Fe;if(te.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(_t),W.translateZ(Xe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Pe[10]===-1)W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const dt=mt+Xe,b=w+Xe,_=st-_t,H=Me+(Ne-_t),j=at*w/b*dt,re=Ve*w/b*dt;W.projectionMatrix.makePerspective(_,H,j,re,dt,b),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Ge(W,te){te===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(te.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let te=W.near,Ee=W.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(Ee=g.depthFar)),K.near=M.near=x.near=te,K.far=M.far=x.far=Ee,(ie!==K.near||ee!==K.far)&&(r.updateRenderState({depthNear:K.near,depthFar:K.far}),ie=K.near,ee=K.far),K.layers.mask=W.layers.mask|6,x.layers.mask=K.layers.mask&3,M.layers.mask=K.layers.mask&5;const Ne=W.parent,Pe=K.cameras;Ge(K,Ne);for(let Ye=0;Ye<Pe.length;Ye++)Ge(Pe[Ye],Ne);Pe.length===2?be(K,x,M):K.projectionMatrix.copy(x.projectionMatrix),We(W,K,Ne)};function We(W,te,Ee){Ee===null?W.matrix.copy(te.matrixWorld):(W.matrix.copy(Ee.matrixWorld),W.matrix.invert(),W.matrix.multiply(te.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=fa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(v===null&&S===null))return p},this.setFoveation=function(W){p=W,v!==null&&(v.fixedFoveation=W),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(K)},this.getCameraTexture=function(W){return d[W]};let Je=null;function it(W,te){if(m=te.getViewerPose(h||s),D=te,m!==null){const Ee=m.views;S!==null&&(n.setRenderTargetFramebuffer(C,S.framebuffer),n.setRenderTarget(C));let Ne=!1;Ee.length!==K.cameras.length&&(K.cameras.length=0,Ne=!0);for(let w=0;w<Ee.length;w++){const at=Ee[w];let Ve=null;if(S!==null)Ve=S.getViewport(at);else{const Ae=f.getViewSubImage(v,at);Ve=Ae.viewport,w===0&&(n.setRenderTargetTextures(C,Ae.colorTexture,Ae.depthStencilTexture),n.setRenderTarget(C))}let Fe=U[w];Fe===void 0&&(Fe=new Dn,Fe.layers.enable(w),Fe.viewport=new Mt,U[w]=Fe),Fe.matrix.fromArray(at.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(at.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),w===0&&(K.matrix.copy(Fe.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Ne===!0&&K.cameras.push(Fe)}const Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&L){f=i.getBinding();const w=f.getDepthInformation(Ee[0]);w&&w.isValid&&w.texture&&g.init(w,r.renderState)}if(Pe&&Pe.includes("camera-access")&&L){n.state.unbindTexture(),f=i.getBinding();for(let w=0;w<Ee.length;w++){const at=Ee[w].camera;if(at){let Ve=d[at];Ve||(Ve=new Co,d[at]=Ve);const Fe=f.getCameraImage(at);Ve.sourceTexture=Fe}}}}for(let Ee=0;Ee<k.length;Ee++){const Ne=I[Ee],Pe=k[Ee];Ne!==null&&Pe!==void 0&&Pe.update(Ne,te,h||s)}Je&&Je(W,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),D=null}const Qe=new Wo;Qe.setAnimationLoop(it),this.setAnimationLoop=function(W){Je=W},this.dispose=function(){}}}const en=new No,bd=new Kt;function Cd(e,n){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Io(e)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,N,y,C){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(g,d):d.isMeshToonMaterial?(o(g,d),f(g,d)):d.isMeshPhongMaterial?(o(g,d),m(g,d)):d.isMeshStandardMaterial?(o(g,d),v(g,d),d.isMeshPhysicalMaterial&&S(g,d,C)):d.isMeshMatcapMaterial?(o(g,d),D(g,d)):d.isMeshDepthMaterial?o(g,d):d.isMeshDistanceMaterial?(o(g,d),L(g,d)):d.isMeshNormalMaterial?o(g,d):d.isLineBasicMaterial?(s(g,d),d.isLineDashedMaterial&&c(g,d)):d.isPointsMaterial?p(g,d,N,y):d.isSpriteMaterial?h(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===wt&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===wt&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const N=n.get(d),y=N.envMap,C=N.envMapRotation;y&&(g.envMap.value=y,en.copy(C),en.x*=-1,en.y*=-1,en.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(en.y*=-1,en.z*=-1),g.envMapRotation.value.setFromMatrix4(bd.makeRotationFromEuler(en)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function s(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function c(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function p(g,d,N,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*N,g.scale.value=y*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function m(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function v(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function S(g,d,N){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===wt&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=N.texture,g.transmissionSamplerSize.value.set(N.width,N.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function D(g,d){d.matcap&&(g.matcap.value=d.matcap)}function L(g,d){const N=n.get(d).light;g.referencePosition.value.setFromMatrixPosition(N.matrixWorld),g.nearDistance.value=N.shadow.camera.near,g.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wd(e,n,t,i){let r={},o={},s=[];const c=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function p(N,y){const C=y.program;i.uniformBlockBinding(N,C)}function h(N,y){let C=r[N.id];C===void 0&&(D(N),C=m(N),r[N.id]=C,N.addEventListener("dispose",g));const k=y.program;i.updateUBOMapping(N,k);const I=n.render.frame;o[N.id]!==I&&(v(N),o[N.id]=I)}function m(N){const y=f();N.__bindingPointIndex=y;const C=e.createBuffer(),k=N.__size,I=N.usage;return e.bindBuffer(e.UNIFORM_BUFFER,C),e.bufferData(e.UNIFORM_BUFFER,k,I),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,C),C}function f(){for(let N=0;N<c;N++)if(s.indexOf(N)===-1)return s.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(N){const y=r[N.id],C=N.uniforms,k=N.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let I=0,V=C.length;I<V;I++){const $=Array.isArray(C[I])?C[I]:[C[I]];for(let x=0,M=$.length;x<M;x++){const U=$[x];if(S(U,I,x,k)===!0){const K=U.__offset,ie=Array.isArray(U.value)?U.value:[U.value];let ee=0;for(let oe=0;oe<ie.length;oe++){const Q=ie[oe],he=L(Q);typeof Q=="number"||typeof Q=="boolean"?(U.__data[0]=Q,e.bufferSubData(e.UNIFORM_BUFFER,K+ee,U.__data)):Q.isMatrix3?(U.__data[0]=Q.elements[0],U.__data[1]=Q.elements[1],U.__data[2]=Q.elements[2],U.__data[3]=0,U.__data[4]=Q.elements[3],U.__data[5]=Q.elements[4],U.__data[6]=Q.elements[5],U.__data[7]=0,U.__data[8]=Q.elements[6],U.__data[9]=Q.elements[7],U.__data[10]=Q.elements[8],U.__data[11]=0):(Q.toArray(U.__data,ee),ee+=he.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,K,U.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function S(N,y,C,k){const I=N.value,V=y+"_"+C;if(k[V]===void 0)return typeof I=="number"||typeof I=="boolean"?k[V]=I:k[V]=I.clone(),!0;{const $=k[V];if(typeof I=="number"||typeof I=="boolean"){if($!==I)return k[V]=I,!0}else if($.equals(I)===!1)return $.copy(I),!0}return!1}function D(N){const y=N.uniforms;let C=0;const k=16;for(let V=0,$=y.length;V<$;V++){const x=Array.isArray(y[V])?y[V]:[y[V]];for(let M=0,U=x.length;M<U;M++){const K=x[M],ie=Array.isArray(K.value)?K.value:[K.value];for(let ee=0,oe=ie.length;ee<oe;ee++){const Q=ie[ee],he=L(Q),q=C%k,Te=q%he.boundary,be=q+Te;C+=Te,be!==0&&k-be<he.storage&&(C+=k-be),K.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=C,C+=he.storage}}}const I=C%k;return I>0&&(C+=k-I),N.__size=C,N.__cache={},this}function L(N){const y={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(y.boundary=4,y.storage=4):N.isVector2?(y.boundary=8,y.storage=8):N.isVector3||N.isColor?(y.boundary=16,y.storage=12):N.isVector4?(y.boundary=16,y.storage=16):N.isMatrix3?(y.boundary=48,y.storage=48):N.isMatrix4?(y.boundary=64,y.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),y}function g(N){const y=N.target;y.removeEventListener("dispose",g);const C=s.indexOf(y.__bindingPointIndex);s.splice(C,1),e.deleteBuffer(r[y.id]),delete r[y.id],delete o[y.id]}function d(){for(const N in r)e.deleteBuffer(r[N]);s=[],r={},o={}}return{bind:p,update:h,dispose:d}}class Xp{constructor(n={}){const{canvas:t=oa(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:v=!1}=n;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=s;const D=new Uint32Array(4),L=new Int32Array(4);let g=null,d=null;const N=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let k=!1;this._outputColorSpace=Tn;let I=0,V=0,$=null,x=-1,M=null;const U=new Mt,K=new Mt;let ie=null;const ee=new nt(0);let oe=0,Q=t.width,he=t.height,q=1,Te=null,be=null;const Ge=new Mt(0,0,Q,he),We=new Mt(0,0,Q,he);let Je=!1;const it=new go;let Qe=!1,W=!1;const te=new Kt,Ee=new ke,Ne=new Mt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function mt(){return $===null?q:1}let w=i;function at(a,u){return t.getContext(a,u)}try{const a={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:p,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${aa}`),t.addEventListener("webglcontextlost",z,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",se,!1),w===null){const u="webgl2";if(w=at(u,a),w===null)throw at(u)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(a){throw console.error("THREE.WebGLRenderer: "+a.message),a}let Ve,Fe,Ae,st,Me,Xe,_t,dt,b,_,H,j,re,Y,Le,ue,Ce,ye,le,me,Re,we,_e,De;function P(){Ve=new Hf(w),Ve.init(),we=new Td(w,Ve),Fe=new Df(w,Ve,n,we),Ae=new Ed(w,Ve),Fe.reversedDepthBuffer&&v&&Ae.buffers.depth.setReversed(!0),st=new Vf(w),Me=new ad,Xe=new Sd(w,Ve,Ae,Me,Fe,we,st),_t=new If(C),dt=new Bf(C),b=new Ys(w),_e=new Lf(w,b),_=new Gf(w,b,st,_e),H=new Wf(w,_,b,st),le=new zf(w,Fe,Xe),ue=new Uf(Me),j=new od(C,_t,dt,Ve,Fe,_e,ue),re=new Cd(C,Me),Y=new cd,Le=new hd(Ve),ye=new Pf(C,_t,dt,Ae,H,S,p),Ce=new gd(C,H,Fe),De=new wd(w,st,Fe,Ae),me=new yf(w,Ve,st),Re=new kf(w,Ve,st),st.programs=j.programs,C.capabilities=Fe,C.extensions=Ve,C.properties=Me,C.renderLists=Y,C.shadowMap=Ce,C.state=Ae,C.info=st}P();const fe=new Rd(C,w);this.xr=fe,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const a=Ve.get("WEBGL_lose_context");a&&a.loseContext()},this.forceContextRestore=function(){const a=Ve.get("WEBGL_lose_context");a&&a.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(a){a!==void 0&&(q=a,this.setSize(Q,he,!1))},this.getSize=function(a){return a.set(Q,he)},this.setSize=function(a,u,E=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=a,he=u,t.width=Math.floor(a*q),t.height=Math.floor(u*q),E===!0&&(t.style.width=a+"px",t.style.height=u+"px"),this.setViewport(0,0,a,u)},this.getDrawingBufferSize=function(a){return a.set(Q*q,he*q).floor()},this.setDrawingBufferSize=function(a,u,E){Q=a,he=u,q=E,t.width=Math.floor(a*E),t.height=Math.floor(u*E),this.setViewport(0,0,a,u)},this.getCurrentViewport=function(a){return a.copy(U)},this.getViewport=function(a){return a.copy(Ge)},this.setViewport=function(a,u,E,A){a.isVector4?Ge.set(a.x,a.y,a.z,a.w):Ge.set(a,u,E,A),Ae.viewport(U.copy(Ge).multiplyScalar(q).round())},this.getScissor=function(a){return a.copy(We)},this.setScissor=function(a,u,E,A){a.isVector4?We.set(a.x,a.y,a.z,a.w):We.set(a,u,E,A),Ae.scissor(K.copy(We).multiplyScalar(q).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(a){Ae.setScissorTest(Je=a)},this.setOpaqueSort=function(a){Te=a},this.setTransparentSort=function(a){be=a},this.getClearColor=function(a){return a.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(a=!0,u=!0,E=!0){let A=0;if(a){let R=!1;if($!==null){const T=$.texture.format;R=T===Do||T===yo||T===Lo}if(R){const T=$.texture.type,B=T===cn||T===On||T===ri||T===Nn||T===Ro||T===bo,F=ye.getClearColor(),O=ye.getClearAlpha(),G=F.r,Z=F.g,X=F.b;B?(D[0]=G,D[1]=Z,D[2]=X,D[3]=O,w.clearBufferuiv(w.COLOR,0,D)):(L[0]=G,L[1]=Z,L[2]=X,L[3]=O,w.clearBufferiv(w.COLOR,0,L))}else A|=w.COLOR_BUFFER_BIT}u&&(A|=w.DEPTH_BUFFER_BIT),E&&(A|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(A)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",z,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",se,!1),ye.dispose(),Y.dispose(),Le.dispose(),Me.dispose(),_t.dispose(),dt.dispose(),H.dispose(),_e.dispose(),De.dispose(),j.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Pt),fe.removeEventListener("sessionend",Hn),zt.stop()};function z(a){a.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const a=st.autoReset,u=Ce.enabled,E=Ce.autoUpdate,A=Ce.needsUpdate,R=Ce.type;P(),st.autoReset=a,Ce.enabled=u,Ce.autoUpdate=E,Ce.needsUpdate=A,Ce.type=R}function se(a){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",a.statusMessage)}function J(a){const u=a.target;u.removeEventListener("dispose",J),xe(u)}function xe(a){ze(a),Me.remove(a)}function ze(a){const u=Me.get(a).programs;u!==void 0&&(u.forEach(function(E){j.releaseProgram(E)}),a.isShaderMaterial&&j.releaseShaderCache(a))}this.renderBufferDirect=function(a,u,E,A,R,T){u===null&&(u=Pe);const B=R.isMesh&&R.matrixWorld.determinant()<0,F=Xn(a,u,E,A,R);Ae.setMaterial(A,B);let O=E.index,G=1;if(A.wireframe===!0){if(O=_.getWireframeAttribute(E),O===void 0)return;G=2}const Z=E.drawRange,X=E.attributes.position;let ne=Z.start*G,de=(Z.start+Z.count)*G;T!==null&&(ne=Math.max(ne,T.start*G),de=Math.min(de,(T.start+T.count)*G)),O!==null?(ne=Math.max(ne,0),de=Math.min(de,O.count)):X!=null&&(ne=Math.max(ne,0),de=Math.min(de,X.count));const ae=de-ne;if(ae<0||ae===1/0)return;_e.setup(R,A,F,E,O);let ce,ge=me;if(O!==null&&(ce=b.get(O),ge=Re,ge.setIndex(ce)),R.isMesh)A.wireframe===!0?(Ae.setLineWidth(A.wireframeLinewidth*mt()),ge.setMode(w.LINES)):ge.setMode(w.TRIANGLES);else if(R.isLine){let pe=A.linewidth;pe===void 0&&(pe=1),Ae.setLineWidth(pe*mt()),R.isLineSegments?ge.setMode(w.LINES):R.isLineLoop?ge.setMode(w.LINE_LOOP):ge.setMode(w.LINE_STRIP)}else R.isPoints?ge.setMode(w.POINTS):R.isSprite&&ge.setMode(w.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)Li("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))ge.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{const pe=R._multiDrawStarts,Ie=R._multiDrawCounts,Ue=R._multiDrawCount,Ke=O?b.get(O).bytesPerElement:1,Oe=Me.get(A).currentProgram.getUniforms();for(let je=0;je<Ue;je++)Oe.setValue(w,"_gl_DrawID",je),ge.render(pe[je]/Ke,Ie[je])}else if(R.isInstancedMesh)ge.renderInstances(ne,ae,R.count);else if(E.isInstancedBufferGeometry){const pe=E._maxInstanceCount!==void 0?E._maxInstanceCount:1/0,Ie=Math.min(E.instanceCount,pe);ge.renderInstances(ne,ae,Ie)}else ge.render(ne,ae)};function rt(a,u,E){a.transparent===!0&&a.side===Gt&&a.forceSinglePass===!1?(a.side=wt,a.needsUpdate=!0,fn(a,u,E),a.side=xn,a.needsUpdate=!0,fn(a,u,E),a.side=Gt):fn(a,u,E)}this.compile=function(a,u,E=null){E===null&&(E=a),d=Le.get(E),d.init(u),y.push(d),E.traverseVisible(function(R){R.isLight&&R.layers.test(u.layers)&&(d.pushLight(R),R.castShadow&&d.pushShadow(R))}),a!==E&&a.traverseVisible(function(R){R.isLight&&R.layers.test(u.layers)&&(d.pushLight(R),R.castShadow&&d.pushShadow(R))}),d.setupLights();const A=new Set;return a.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;const T=R.material;if(T)if(Array.isArray(T))for(let B=0;B<T.length;B++){const F=T[B];rt(F,E,R),A.add(F)}else rt(T,E,R),A.add(T)}),d=y.pop(),A},this.compileAsync=function(a,u,E=null){const A=this.compile(a,u,E);return new Promise(R=>{function T(){if(A.forEach(function(B){Me.get(B).currentProgram.isReady()&&A.delete(B)}),A.size===0){R(a);return}setTimeout(T,10)}Ve.get("KHR_parallel_shader_compile")!==null?T():setTimeout(T,10)})};let et=null;function Ut(a){et&&et(a)}function Pt(){zt.stop()}function Hn(){zt.start()}const zt=new Wo;zt.setAnimationLoop(Ut),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(a){et=a,fe.setAnimationLoop(a),a===null?zt.stop():zt.start()},fe.addEventListener("sessionstart",Pt),fe.addEventListener("sessionend",Hn),this.render=function(a,u){if(u!==void 0&&u.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(a.matrixWorldAutoUpdate===!0&&a.updateMatrixWorld(),u.parent===null&&u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(u),u=fe.getCamera()),a.isScene===!0&&a.onBeforeRender(C,a,u,$),d=Le.get(a,y.length),d.init(u),y.push(d),te.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),it.setFromProjectionMatrix(te,$i,u.reversedDepth),W=this.localClippingEnabled,Qe=ue.init(this.clippingPlanes,W),g=Y.get(a,N.length),g.init(),N.push(g),fe.enabled===!0&&fe.isPresenting===!0){const T=C.xr.getDepthSensingMesh();T!==null&&bn(T,u,-1/0,C.sortObjects)}bn(a,u,0,C.sortObjects),g.finish(),C.sortObjects===!0&&g.sort(Te,be),Ye=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Ye&&ye.addToRenderList(g,a),this.info.render.frame++,Qe===!0&&ue.beginShadows();const E=d.state.shadowsArray;Ce.render(E,a,u),Qe===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const A=g.opaque,R=g.transmissive;if(d.setupLights(),u.isArrayCamera){const T=u.cameras;if(R.length>0)for(let B=0,F=T.length;B<F;B++){const O=T[B];kn(A,R,a,O)}Ye&&ye.render(a);for(let B=0,F=T.length;B<F;B++){const O=T[B];Gn(g,a,O,O.viewport)}}else R.length>0&&kn(A,R,a,u),Ye&&ye.render(a),Gn(g,a,u);$!==null&&V===0&&(Xe.updateMultisampleRenderTarget($),Xe.updateRenderTargetMipmap($)),a.isScene===!0&&a.onAfterRender(C,a,u),_e.resetDefaultState(),x=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],Qe===!0&&ue.setGlobalState(C.clippingPlanes,d.state.camera)):d=null,N.pop(),N.length>0?g=N[N.length-1]:g=null};function bn(a,u,E,A){if(a.visible===!1)return;if(a.layers.test(u.layers)){if(a.isGroup)E=a.renderOrder;else if(a.isLOD)a.autoUpdate===!0&&a.update(u);else if(a.isLight)d.pushLight(a),a.castShadow&&d.pushShadow(a);else if(a.isSprite){if(!a.frustumCulled||it.intersectsSprite(a)){A&&Ne.setFromMatrixPosition(a.matrixWorld).applyMatrix4(te);const B=H.update(a),F=a.material;F.visible&&g.push(a,B,F,E,Ne.z,null)}}else if((a.isMesh||a.isLine||a.isPoints)&&(!a.frustumCulled||it.intersectsObject(a))){const B=H.update(a),F=a.material;if(A&&(a.boundingSphere!==void 0?(a.boundingSphere===null&&a.computeBoundingSphere(),Ne.copy(a.boundingSphere.center)):(B.boundingSphere===null&&B.computeBoundingSphere(),Ne.copy(B.boundingSphere.center)),Ne.applyMatrix4(a.matrixWorld).applyMatrix4(te)),Array.isArray(F)){const O=B.groups;for(let G=0,Z=O.length;G<Z;G++){const X=O[G],ne=F[X.materialIndex];ne&&ne.visible&&g.push(a,B,ne,E,Ne.z,X)}}else F.visible&&g.push(a,B,F,E,Ne.z,null)}}const T=a.children;for(let B=0,F=T.length;B<F;B++)bn(T[B],u,E,A)}function Gn(a,u,E,A){const R=a.opaque,T=a.transmissive,B=a.transparent;d.setupLightsView(E),Qe===!0&&ue.setGlobalState(C.clippingPlanes,E),A&&Ae.viewport(U.copy(A)),R.length>0&&Qt(R,u,E),T.length>0&&Qt(T,u,E),B.length>0&&Qt(B,u,E),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function kn(a,u,E,A){if((E.isScene===!0?E.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[A.id]===void 0&&(d.state.transmissionRenderTarget[A.id]=new Mn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Zt:cn,minFilter:on,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const T=d.state.transmissionRenderTarget[A.id],B=A.viewport||U;T.setSize(B.z*C.transmissionResolutionScale,B.w*C.transmissionResolutionScale);const F=C.getRenderTarget(),O=C.getActiveCubeFace(),G=C.getActiveMipmapLevel();C.setRenderTarget(T),C.getClearColor(ee),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),Ye&&ye.render(E);const Z=C.toneMapping;C.toneMapping=jt;const X=A.viewport;if(A.viewport!==void 0&&(A.viewport=void 0),d.setupLightsView(A),Qe===!0&&ue.setGlobalState(C.clippingPlanes,A),Qt(a,E,A),Xe.updateMultisampleRenderTarget(T),Xe.updateRenderTargetMipmap(T),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let de=0,ae=u.length;de<ae;de++){const ce=u[de],ge=ce.object,pe=ce.geometry,Ie=ce.material,Ue=ce.group;if(Ie.side===Gt&&ge.layers.test(A.layers)){const Ke=Ie.side;Ie.side=wt,Ie.needsUpdate=!0,Vn(ge,E,A,pe,Ie,Ue),Ie.side=Ke,Ie.needsUpdate=!0,ne=!0}}ne===!0&&(Xe.updateMultisampleRenderTarget(T),Xe.updateRenderTargetMipmap(T))}C.setRenderTarget(F,O,G),C.setClearColor(ee,oe),X!==void 0&&(A.viewport=X),C.toneMapping=Z}function Qt(a,u,E){const A=u.isScene===!0?u.overrideMaterial:null;for(let R=0,T=a.length;R<T;R++){const B=a[R],F=B.object,O=B.geometry,G=B.group;let Z=B.material;Z.allowOverride===!0&&A!==null&&(Z=A),F.layers.test(E.layers)&&Vn(F,u,E,O,Z,G)}}function Vn(a,u,E,A,R,T){a.onBeforeRender(C,u,E,A,R,T),a.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,a.matrixWorld),a.normalMatrix.getNormalMatrix(a.modelViewMatrix),R.onBeforeRender(C,u,E,A,a,T),R.transparent===!0&&R.side===Gt&&R.forceSinglePass===!1?(R.side=wt,R.needsUpdate=!0,C.renderBufferDirect(E,u,A,R,a,T),R.side=xn,R.needsUpdate=!0,C.renderBufferDirect(E,u,A,R,a,T),R.side=Gt):C.renderBufferDirect(E,u,A,R,a,T),a.onAfterRender(C,u,E,A,R,T)}function fn(a,u,E){u.isScene!==!0&&(u=Pe);const A=Me.get(a),R=d.state.lights,T=d.state.shadowsArray,B=R.state.version,F=j.getParameters(a,R.state,T,u,E),O=j.getProgramCacheKey(F);let G=A.programs;A.environment=a.isMeshStandardMaterial?u.environment:null,A.fog=u.fog,A.envMap=(a.isMeshStandardMaterial?dt:_t).get(a.envMap||A.environment),A.envMapRotation=A.environment!==null&&a.envMap===null?u.environmentRotation:a.envMapRotation,G===void 0&&(a.addEventListener("dispose",J),G=new Map,A.programs=G);let Z=G.get(O);if(Z!==void 0){if(A.currentProgram===Z&&A.lightsStateVersion===B)return Wn(a,F),Z}else F.uniforms=j.getUniforms(a),a.onBeforeCompile(F,C),Z=j.acquireProgram(F,O),G.set(O,Z),A.uniforms=F.uniforms;const X=A.uniforms;return(!a.isShaderMaterial&&!a.isRawShaderMaterial||a.clipping===!0)&&(X.clippingPlanes=ue.uniform),Wn(a,F),A.needsLights=fi(a),A.lightsStateVersion=B,A.needsLights&&(X.ambientLightColor.value=R.state.ambient,X.lightProbe.value=R.state.probe,X.directionalLights.value=R.state.directional,X.directionalLightShadows.value=R.state.directionalShadow,X.spotLights.value=R.state.spot,X.spotLightShadows.value=R.state.spotShadow,X.rectAreaLights.value=R.state.rectArea,X.ltc_1.value=R.state.rectAreaLTC1,X.ltc_2.value=R.state.rectAreaLTC2,X.pointLights.value=R.state.point,X.pointLightShadows.value=R.state.pointShadow,X.hemisphereLights.value=R.state.hemi,X.directionalShadowMap.value=R.state.directionalShadowMap,X.directionalShadowMatrix.value=R.state.directionalShadowMatrix,X.spotShadowMap.value=R.state.spotShadowMap,X.spotLightMatrix.value=R.state.spotLightMatrix,X.spotLightMap.value=R.state.spotLightMap,X.pointShadowMap.value=R.state.pointShadowMap,X.pointShadowMatrix.value=R.state.pointShadowMatrix),A.currentProgram=Z,A.uniformsList=null,Z}function zn(a){if(a.uniformsList===null){const u=a.currentProgram.getUniforms();a.uniformsList=ei.seqWithValue(u.seq,a.uniforms)}return a.uniformsList}function Wn(a,u){const E=Me.get(a);E.outputColorSpace=u.outputColorSpace,E.batching=u.batching,E.batchingColor=u.batchingColor,E.instancing=u.instancing,E.instancingColor=u.instancingColor,E.instancingMorph=u.instancingMorph,E.skinning=u.skinning,E.morphTargets=u.morphTargets,E.morphNormals=u.morphNormals,E.morphColors=u.morphColors,E.morphTargetsCount=u.morphTargetsCount,E.numClippingPlanes=u.numClippingPlanes,E.numIntersection=u.numClipIntersection,E.vertexAlphas=u.vertexAlphas,E.vertexTangents=u.vertexTangents,E.toneMapping=u.toneMapping}function Xn(a,u,E,A,R){u.isScene!==!0&&(u=Pe),Xe.resetTextureUnits();const T=u.fog,B=A.isMeshStandardMaterial?u.environment:null,F=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:vt,O=(A.isMeshStandardMaterial?dt:_t).get(A.envMap||B),G=A.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,Z=!!E.attributes.tangent&&(!!A.normalMap||A.anisotropy>0),X=!!E.morphAttributes.position,ne=!!E.morphAttributes.normal,de=!!E.morphAttributes.color;let ae=jt;A.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ae=C.toneMapping);const ce=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,ge=ce!==void 0?ce.length:0,pe=Me.get(A),Ie=d.state.lights;if(Qe===!0&&(W===!0||a!==M)){const lt=a===M&&A.id===x;ue.setState(A,a,lt)}let Ue=!1;A.version===pe.__version?(pe.needsLights&&pe.lightsStateVersion!==Ie.state.version||pe.outputColorSpace!==F||R.isBatchedMesh&&pe.batching===!1||!R.isBatchedMesh&&pe.batching===!0||R.isBatchedMesh&&pe.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&pe.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&pe.instancing===!1||!R.isInstancedMesh&&pe.instancing===!0||R.isSkinnedMesh&&pe.skinning===!1||!R.isSkinnedMesh&&pe.skinning===!0||R.isInstancedMesh&&pe.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&pe.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&pe.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&pe.instancingMorph===!1&&R.morphTexture!==null||pe.envMap!==O||A.fog===!0&&pe.fog!==T||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==ue.numPlanes||pe.numIntersection!==ue.numIntersection)||pe.vertexAlphas!==G||pe.vertexTangents!==Z||pe.morphTargets!==X||pe.morphNormals!==ne||pe.morphColors!==de||pe.toneMapping!==ae||pe.morphTargetsCount!==ge)&&(Ue=!0):(Ue=!0,pe.__version=A.version);let Ke=pe.currentProgram;Ue===!0&&(Ke=fn(A,u,R));let Oe=!1,je=!1,pt=!1;const Be=Ke.getUniforms(),He=pe.uniforms;if(Ae.useProgram(Ke.program)&&(Oe=!0,je=!0,pt=!0),A.id!==x&&(x=A.id,je=!0),Oe||M!==a){Ae.buffers.depth.getReversed()&&a.reversedDepth!==!0&&(a._reversedDepth=!0,a.updateProjectionMatrix()),Be.setValue(w,"projectionMatrix",a.projectionMatrix),Be.setValue(w,"viewMatrix",a.matrixWorldInverse);const gt=Be.map.cameraPosition;gt!==void 0&&gt.setValue(w,Ee.setFromMatrixPosition(a.matrixWorld)),Fe.logarithmicDepthBuffer&&Be.setValue(w,"logDepthBufFC",2/(Math.log(a.far+1)/Math.LN2)),(A.isMeshPhongMaterial||A.isMeshToonMaterial||A.isMeshLambertMaterial||A.isMeshBasicMaterial||A.isMeshStandardMaterial||A.isShaderMaterial)&&Be.setValue(w,"isOrthographic",a.isOrthographicCamera===!0),M!==a&&(M=a,je=!0,pt=!0)}if(R.isSkinnedMesh){Be.setOptional(w,R,"bindMatrix"),Be.setOptional(w,R,"bindMatrixInverse");const lt=R.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),Be.setValue(w,"boneTexture",lt.boneTexture,Xe))}R.isBatchedMesh&&(Be.setOptional(w,R,"batchingTexture"),Be.setValue(w,"batchingTexture",R._matricesTexture,Xe),Be.setOptional(w,R,"batchingIdTexture"),Be.setValue(w,"batchingIdTexture",R._indirectTexture,Xe),Be.setOptional(w,R,"batchingColorTexture"),R._colorsTexture!==null&&Be.setValue(w,"batchingColorTexture",R._colorsTexture,Xe));const Ze=E.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&le.update(R,E,Ke),(je||pe.receiveShadow!==R.receiveShadow)&&(pe.receiveShadow=R.receiveShadow,Be.setValue(w,"receiveShadow",R.receiveShadow)),A.isMeshGouraudMaterial&&A.envMap!==null&&(He.envMap.value=O,He.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1),A.isMeshStandardMaterial&&A.envMap===null&&u.environment!==null&&(He.envMapIntensity.value=u.environmentIntensity),je&&(Be.setValue(w,"toneMappingExposure",C.toneMappingExposure),pe.needsLights&&Kn(He,pt),T&&A.fog===!0&&re.refreshFogUniforms(He,T),re.refreshMaterialUniforms(He,A,q,he,d.state.transmissionRenderTarget[a.id]),ei.upload(w,zn(pe),He,Xe)),A.isShaderMaterial&&A.uniformsNeedUpdate===!0&&(ei.upload(w,zn(pe),He,Xe),A.uniformsNeedUpdate=!1),A.isSpriteMaterial&&Be.setValue(w,"center",R.center),Be.setValue(w,"modelViewMatrix",R.modelViewMatrix),Be.setValue(w,"normalMatrix",R.normalMatrix),Be.setValue(w,"modelMatrix",R.matrixWorld),A.isShaderMaterial||A.isRawShaderMaterial){const lt=A.uniformsGroups;for(let gt=0,Rt=lt.length;gt<Rt;gt++){const Lt=lt[gt];De.update(Lt,Ke),De.bind(Lt,Ke)}}return Ke}function Kn(a,u){a.ambientLightColor.needsUpdate=u,a.lightProbe.needsUpdate=u,a.directionalLights.needsUpdate=u,a.directionalLightShadows.needsUpdate=u,a.pointLights.needsUpdate=u,a.pointLightShadows.needsUpdate=u,a.spotLights.needsUpdate=u,a.spotLightShadows.needsUpdate=u,a.rectAreaLights.needsUpdate=u,a.hemisphereLights.needsUpdate=u}function fi(a){return a.isMeshLambertMaterial||a.isMeshToonMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isShadowMaterial||a.isShaderMaterial&&a.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(a,u,E){const A=Me.get(a);A.__autoAllocateDepthBuffer=a.resolveDepthBuffer===!1,A.__autoAllocateDepthBuffer===!1&&(A.__useRenderToTexture=!1),Me.get(a.texture).__webglTexture=u,Me.get(a.depthTexture).__webglTexture=A.__autoAllocateDepthBuffer?void 0:E,A.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(a,u){const E=Me.get(a);E.__webglFramebuffer=u,E.__useDefaultFramebuffer=u===void 0};const Wt=w.createFramebuffer();this.setRenderTarget=function(a,u=0,E=0){$=a,I=u,V=E;let A=!0,R=null,T=!1,B=!1;if(a){const O=Me.get(a);if(O.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(w.FRAMEBUFFER,null),A=!1;else if(O.__webglFramebuffer===void 0)Xe.setupRenderTarget(a);else if(O.__hasExternalTextures)Xe.rebindTextures(a,Me.get(a.texture).__webglTexture,Me.get(a.depthTexture).__webglTexture);else if(a.depthBuffer){const X=a.depthTexture;if(O.__boundDepthTexture!==X){if(X!==null&&Me.has(X)&&(a.width!==X.image.width||a.height!==X.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(a)}}const G=a.texture;(G.isData3DTexture||G.isDataArrayTexture||G.isCompressedArrayTexture)&&(B=!0);const Z=Me.get(a).__webglFramebuffer;a.isWebGLCubeRenderTarget?(Array.isArray(Z[u])?R=Z[u][E]:R=Z[u],T=!0):a.samples>0&&Xe.useMultisampledRTT(a)===!1?R=Me.get(a).__webglMultisampledFramebuffer:Array.isArray(Z)?R=Z[E]:R=Z,U.copy(a.viewport),K.copy(a.scissor),ie=a.scissorTest}else U.copy(Ge).multiplyScalar(q).floor(),K.copy(We).multiplyScalar(q).floor(),ie=Je;if(E!==0&&(R=Wt),Ae.bindFramebuffer(w.FRAMEBUFFER,R)&&A&&Ae.drawBuffers(a,R),Ae.viewport(U),Ae.scissor(K),Ae.setScissorTest(ie),T){const O=Me.get(a.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+u,O.__webglTexture,E)}else if(B){const O=u;for(let G=0;G<a.textures.length;G++){const Z=Me.get(a.textures[G]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+G,Z.__webglTexture,E,O)}}else if(a!==null&&E!==0){const O=Me.get(a.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,O.__webglTexture,E)}x=-1},this.readRenderTargetPixels=function(a,u,E,A,R,T,B,F=0){if(!(a&&a.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let O=Me.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&B!==void 0&&(O=O[B]),O){Ae.bindFramebuffer(w.FRAMEBUFFER,O);try{const G=a.textures[F],Z=G.format,X=G.type;if(!Fe.textureFormatReadable(Z)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(X)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}u>=0&&u<=a.width-A&&E>=0&&E<=a.height-R&&(a.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+F),w.readPixels(u,E,A,R,we.convert(Z),we.convert(X),T))}finally{const G=$!==null?Me.get($).__webglFramebuffer:null;Ae.bindFramebuffer(w.FRAMEBUFFER,G)}}},this.readRenderTargetPixelsAsync=async function(a,u,E,A,R,T,B,F=0){if(!(a&&a.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let O=Me.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&B!==void 0&&(O=O[B]),O)if(u>=0&&u<=a.width-A&&E>=0&&E<=a.height-R){Ae.bindFramebuffer(w.FRAMEBUFFER,O);const G=a.textures[F],Z=G.format,X=G.type;if(!Fe.textureFormatReadable(Z))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(X))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,ne),w.bufferData(w.PIXEL_PACK_BUFFER,T.byteLength,w.STREAM_READ),a.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+F),w.readPixels(u,E,A,R,we.convert(Z),we.convert(X),0);const de=$!==null?Me.get($).__webglFramebuffer:null;Ae.bindFramebuffer(w.FRAMEBUFFER,de);const ae=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await sa(w,ae,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,ne),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,T),w.deleteBuffer(ne),w.deleteSync(ae),T}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(a,u=null,E=0){const A=Math.pow(2,-E),R=Math.floor(a.image.width*A),T=Math.floor(a.image.height*A),B=u!==null?u.x:0,F=u!==null?u.y:0;Xe.setTexture2D(a,0),w.copyTexSubImage2D(w.TEXTURE_2D,E,0,0,B,F,R,T),Ae.unbindTexture()};const Ft=w.createFramebuffer(),l=w.createFramebuffer();this.copyTextureToTexture=function(a,u,E=null,A=null,R=0,T=null){T===null&&(R!==0?(Li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),T=R,R=0):T=0);let B,F,O,G,Z,X,ne,de,ae;const ce=a.isCompressedTexture?a.mipmaps[T]:a.image;if(E!==null)B=E.max.x-E.min.x,F=E.max.y-E.min.y,O=E.isBox3?E.max.z-E.min.z:1,G=E.min.x,Z=E.min.y,X=E.isBox3?E.min.z:0;else{const Ze=Math.pow(2,-R);B=Math.floor(ce.width*Ze),F=Math.floor(ce.height*Ze),a.isDataArrayTexture?O=ce.depth:a.isData3DTexture?O=Math.floor(ce.depth*Ze):O=1,G=0,Z=0,X=0}A!==null?(ne=A.x,de=A.y,ae=A.z):(ne=0,de=0,ae=0);const ge=we.convert(u.format),pe=we.convert(u.type);let Ie;u.isData3DTexture?(Xe.setTexture3D(u,0),Ie=w.TEXTURE_3D):u.isDataArrayTexture||u.isCompressedArrayTexture?(Xe.setTexture2DArray(u,0),Ie=w.TEXTURE_2D_ARRAY):(Xe.setTexture2D(u,0),Ie=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,u.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,u.unpackAlignment);const Ue=w.getParameter(w.UNPACK_ROW_LENGTH),Ke=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Oe=w.getParameter(w.UNPACK_SKIP_PIXELS),je=w.getParameter(w.UNPACK_SKIP_ROWS),pt=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,ce.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ce.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,G),w.pixelStorei(w.UNPACK_SKIP_ROWS,Z),w.pixelStorei(w.UNPACK_SKIP_IMAGES,X);const Be=a.isDataArrayTexture||a.isData3DTexture,He=u.isDataArrayTexture||u.isData3DTexture;if(a.isDepthTexture){const Ze=Me.get(a),lt=Me.get(u),gt=Me.get(Ze.__renderTarget),Rt=Me.get(lt.__renderTarget);Ae.bindFramebuffer(w.READ_FRAMEBUFFER,gt.__webglFramebuffer),Ae.bindFramebuffer(w.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Lt=0;Lt<O;Lt++)Be&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Me.get(a).__webglTexture,R,X+Lt),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Me.get(u).__webglTexture,T,ae+Lt)),w.blitFramebuffer(G,Z,B,F,ne,de,B,F,w.DEPTH_BUFFER_BIT,w.NEAREST);Ae.bindFramebuffer(w.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(R!==0||a.isRenderTargetTexture||Me.has(a)){const Ze=Me.get(a),lt=Me.get(u);Ae.bindFramebuffer(w.READ_FRAMEBUFFER,Ft),Ae.bindFramebuffer(w.DRAW_FRAMEBUFFER,l);for(let gt=0;gt<O;gt++)Be?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ze.__webglTexture,R,X+gt):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ze.__webglTexture,R),He?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,lt.__webglTexture,T,ae+gt):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,lt.__webglTexture,T),R!==0?w.blitFramebuffer(G,Z,B,F,ne,de,B,F,w.COLOR_BUFFER_BIT,w.NEAREST):He?w.copyTexSubImage3D(Ie,T,ne,de,ae+gt,G,Z,B,F):w.copyTexSubImage2D(Ie,T,ne,de,G,Z,B,F);Ae.bindFramebuffer(w.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else He?a.isDataTexture||a.isData3DTexture?w.texSubImage3D(Ie,T,ne,de,ae,B,F,O,ge,pe,ce.data):u.isCompressedArrayTexture?w.compressedTexSubImage3D(Ie,T,ne,de,ae,B,F,O,ge,ce.data):w.texSubImage3D(Ie,T,ne,de,ae,B,F,O,ge,pe,ce):a.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,T,ne,de,B,F,ge,pe,ce.data):a.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,T,ne,de,ce.width,ce.height,ge,ce.data):w.texSubImage2D(w.TEXTURE_2D,T,ne,de,B,F,ge,pe,ce);w.pixelStorei(w.UNPACK_ROW_LENGTH,Ue),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ke),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Oe),w.pixelStorei(w.UNPACK_SKIP_ROWS,je),w.pixelStorei(w.UNPACK_SKIP_IMAGES,pt),T===0&&u.generateMipmaps&&w.generateMipmap(Ie),Ae.unbindTexture()},this.initRenderTarget=function(a){Me.get(a).__webglFramebuffer===void 0&&Xe.setupRenderTarget(a)},this.initTexture=function(a){a.isCubeTexture?Xe.setTextureCube(a,0):a.isData3DTexture?Xe.setTexture3D(a,0):a.isDataArrayTexture||a.isCompressedArrayTexture?Xe.setTexture2DArray(a,0):Xe.setTexture2D(a,0),Ae.unbindTexture()},this.resetState=function(){I=0,V=0,$=null,Ae.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(n),t.unpackColorSpace=ht._getUnpackColorSpace()}}const co={type:"change"},ji={type:"start"},Zo={type:"end"},jn=new vs,lo=new xo,Pd=Math.cos(70*Bo.DEG2RAD),Et=new ke,bt=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ai=1e-6;class Kp extends gs{constructor(n,t=null){super(n,t),this.state=ot.NONE,this.target=new ke,this.cursor=new ke,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:En.ROTATE,MIDDLE:En.DOLLY,RIGHT:En.PAN},this.touches={ONE:_n.ROTATE,TWO:_n.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ke,this._lastQuaternion=new oi,this._lastTargetPosition=new ke,this._quat=new oi().setFromUnitVectors(n.up,new ke(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ur,this._sphericalDelta=new Ur,this._scale=1,this._panOffset=new ke,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new ke,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yd.bind(this),this._onPointerDown=Ld.bind(this),this._onPointerUp=Dd.bind(this),this._onContextMenu=Hd.bind(this),this._onMouseWheel=Nd.bind(this),this._onKeyDown=Od.bind(this),this._onTouchStart=Fd.bind(this),this._onTouchMove=Bd.bind(this),this._onMouseDown=Ud.bind(this),this._onMouseMove=Id.bind(this),this._interceptControlDown=Gd.bind(this),this._interceptControlUp=kd.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(co),this.update(),this.state=ot.NONE}update(n=null){const t=this.object.position;Et.copy(t).sub(this.target),Et.applyQuaternion(this._quat),this._spherical.setFromVector3(Et),this.autoRotate&&this.state===ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=bt:i>Math.PI&&(i-=bt),r<-Math.PI?r+=bt:r>Math.PI&&(r-=bt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=s!=this._spherical.radius}if(Et.setFromSpherical(this._spherical),Et.applyQuaternion(this._quatInverse),t.copy(this.target).add(Et),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){const c=Et.length();s=this._clampDistance(c*this._scale);const p=c-s;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),o=!!p}else if(this.object.isOrthographicCamera){const c=new ke(this._mouse.x,this._mouse.y,0);c.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=p!==this.object.zoom;const h=new ke(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(c),this.object.updateMatrixWorld(),s=Et.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(jn.origin.copy(this.object.position),jn.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jn.direction))<Pd?this.object.lookAt(this.target):(lo.setFromNormalAndCoplanarPoint(this.object.up,this.target),jn.intersectPlane(lo,this.target))))}else if(this.object.isOrthographicCamera){const s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Ai||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ai||this._lastTargetPosition.distanceToSquared(this.target)>Ai?(this.dispatchEvent(co),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?bt/60*this.autoRotateSpeed*n:bt/60/60*this.autoRotateSpeed}_getZoomScale(n){const t=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,t){Et.setFromMatrixColumn(t,0),Et.multiplyScalar(-n),this._panOffset.add(Et)}_panUp(n,t){this.screenSpacePanning===!0?Et.setFromMatrixColumn(t,1):(Et.setFromMatrixColumn(t,0),Et.crossVectors(this.object.up,Et)),Et.multiplyScalar(n),this._panOffset.add(Et)}_pan(n,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Et.copy(r).sub(this.target);let o=Et.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*o/i.clientHeight,this.object.matrix),this._panUp(2*t*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=n-i.left,o=t-i.top,s=i.width,c=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(o/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientX),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(bt*this._rotateDelta.x/t.clientHeight),this._rotateUp(bt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let t=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,r=n.pageY-t.y,o=Math.sqrt(i*i+r*r);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),r=.5*(n.pageX+i.x),o=.5*(n.pageY+i.y);this._rotateEnd.set(r,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(bt*this._rotateDelta.x/t.clientHeight),this._rotateUp(bt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,r=n.pageY-t.y,o=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const s=(n.pageX+t.x)*.5,c=(n.pageY+t.y)*.5;this._updateZoomParameters(s,c)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(n){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId)return!0;return!1}_trackPointer(n){let t=this._pointerPositions[n.pointerId];t===void 0&&(t=new ct,this._pointerPositions[n.pointerId]=t),t.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const t=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(n){const t=n.deltaMode,i={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Ld(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function yd(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Dd(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zo),this.state=ot.NONE;break;case 1:const n=this._pointers[0],t=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:t.x,pageY:t.y});break}}function Ud(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case En.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=ot.DOLLY;break;case En.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ot.ROTATE}break;case En.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ot.PAN}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(ji)}function Id(e){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Nd(e){this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE||(e.preventDefault(),this.dispatchEvent(ji),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Zo))}function Od(e){this.enabled!==!1&&this._handleKeyDown(e)}function Fd(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case _n.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=ot.TOUCH_ROTATE;break;case _n.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case _n.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=ot.TOUCH_DOLLY_PAN;break;case _n.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(ji)}function Bd(e){switch(this._trackPointer(e),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=ot.NONE}}function Hd(e){this.enabled!==!1&&e.preventDefault()}function Gd(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function kd(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Yp extends Es{constructor(){super();const n=new Yi;n.deleteAttribute("uv");const t=new ai({side:wt}),i=new ai,r=new Ho(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const o=new xt(n,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const s=new Go(n,i,6),c=new qi;c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),c.updateMatrix(),s.setMatrixAt(0,c.matrix),c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),c.updateMatrix(),s.setMatrixAt(1,c.matrix),c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),c.updateMatrix(),s.setMatrixAt(2,c.matrix),c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),c.updateMatrix(),s.setMatrixAt(3,c.matrix),c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),c.updateMatrix(),s.setMatrixAt(4,c.matrix),c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),c.updateMatrix(),s.setMatrixAt(5,c.matrix),this.add(s);const p=new xt(n,dn(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);const h=new xt(n,dn(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const m=new xt(n,dn(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const f=new xt(n,dn(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const v=new xt(n,dn(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);const S=new xt(n,dn(100));S.position.set(0,20,0),S.scale.set(1,.1,1),this.add(S)}dispose(){const n=new Set;this.traverse(t=>{t.isMesh&&(n.add(t.geometry),n.add(t.material))});for(const t of n)t.dispose()}}function dn(e){return new Ss({color:0,emissive:16777215,emissiveIntensity:e})}function qp(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},s={},c=e[0].morphTargetsRelative,p=new si;let h=0;for(let m=0;m<e.length;++m){const f=e[m];let v=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const S in f.attributes){if(!i.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;o[S]===void 0&&(o[S]=[]),o[S].push(f.attributes[S]),v++}if(v!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const S in f.morphAttributes){if(!r.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;s[S]===void 0&&(s[S]=[]),s[S].push(f.morphAttributes[S])}if(n){let S;if(t)S=f.index.count;else if(f.attributes.position!==void 0)S=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;p.addGroup(h,S,m),h+=S}}if(t){let m=0;const f=[];for(let v=0;v<e.length;++v){const S=e[v].index;for(let D=0;D<S.count;++D)f.push(S.getX(D)+m);m+=e[v].attributes.position.count}p.setIndex(f)}for(const m in o){const f=fo(o[m]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;p.setAttribute(m,f)}for(const m in s){const f=s[m][0].length;if(f===0)break;p.morphAttributes=p.morphAttributes||{},p.morphAttributes[m]=[];for(let v=0;v<f;++v){const S=[];for(let L=0;L<s[m].length;++L)S.push(s[m][L][v]);const D=fo(S);if(!D)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;p.morphAttributes[m].push(D)}}return p}function fo(e){let n,t,i,r=-1,o=0;for(let h=0;h<e.length;++h){const m=e[h];if(n===void 0&&(n=m.array.constructor),n!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=m.itemSize),t!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=m.normalized),i!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=m.gpuType),r!==m.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=m.count*t}const s=new n(o),c=new $t(s,t,i);let p=0;for(let h=0;h<e.length;++h){const m=e[h];if(m.isInterleavedBufferAttribute){const f=p/t;for(let v=0,S=m.count;v<S;v++)for(let D=0;D<t;D++){const L=m.getComponent(v,D);c.setComponent(v+f,D,L)}}else s.set(m.array,p);p+=m.count*t}return r!==void 0&&(c.gpuType=r),c}function uo(e,n){if(n===Ts)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===ki||n===ko){let t=e.getIndex();if(t===null){const s=[],c=e.getAttribute("position");if(c!==void 0){for(let p=0;p<c.count;p++)s.push(p);e.setIndex(s),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,r=[];if(n===ki)for(let s=1;s<=i;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=e.clone();return o.setIndex(r),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}class Zp extends Ms{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new ap(t)})}load(n,t,i,r){const o=this;let s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){const h=Un.extractUrlBase(n);s=Un.resolveURL(h,this.path)}else s=Un.extractUrlBase(n);this.manager.itemStart(n);const c=function(h){r?r(h):console.error(h),o.manager.itemError(n),o.manager.itemEnd(n)},p=new Vo(this.manager);p.setPath(this.path),p.setResponseType("arraybuffer"),p.setRequestHeader(this.requestHeader),p.setWithCredentials(this.withCredentials),p.load(n,function(h){try{o.parse(h,s,function(m){t(m),o.manager.itemEnd(n)},c)}catch(m){c(m)}},i,c)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,r){let o;const s={},c={},p=new TextDecoder;if(typeof n=="string")o=JSON.parse(n);else if(n instanceof ArrayBuffer)if(p.decode(new Uint8Array(n,0,4))===jo){try{s[$e.KHR_BINARY_GLTF]=new sp(n)}catch(f){r&&r(f);return}o=JSON.parse(s[$e.KHR_BINARY_GLTF].content)}else o=JSON.parse(p.decode(n));else o=n;if(o.asset===void 0||o.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new Sp(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let m=0;m<this.pluginCallbacks.length;m++){const f=this.pluginCallbacks[m](h);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[f.name]=f,s[f.name]=!0}if(o.extensionsUsed)for(let m=0;m<o.extensionsUsed.length;++m){const f=o.extensionsUsed[m],v=o.extensionsRequired||[];switch(f){case $e.KHR_MATERIALS_UNLIT:s[f]=new Wd;break;case $e.KHR_DRACO_MESH_COMPRESSION:s[f]=new cp(o,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:s[f]=new lp;break;case $e.KHR_MESH_QUANTIZATION:s[f]=new fp;break;default:v.indexOf(f)>=0&&c[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}h.setExtensions(s),h.setPlugins(c),h.parse(i,r)}parseAsync(n,t){const i=this;return new Promise(function(r,o){i.parse(n,t,r,o)})}}function Vd(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class zd{constructor(n){this.parser=n,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let r=t.cache.get(i);if(r)return r;const o=t.json,p=((o.extensions&&o.extensions[this.name]||{}).lights||[])[n];let h;const m=new nt(16777215);p.color!==void 0&&m.setRGB(p.color[0],p.color[1],p.color[2],vt);const f=p.range!==void 0?p.range:0;switch(p.type){case"directional":h=new As(m),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Ho(m),h.distance=f;break;case"spot":h=new xs(m),h.distance=f,p.spot=p.spot||{},p.spot.innerConeAngle=p.spot.innerConeAngle!==void 0?p.spot.innerConeAngle:0,p.spot.outerConeAngle=p.spot.outerConeAngle!==void 0?p.spot.outerConeAngle:Math.PI/4,h.angle=p.spot.outerConeAngle,h.penumbra=1-p.spot.innerConeAngle/p.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+p.type)}return h.position.set(0,0,0),Bt(h,p),p.intensity!==void 0&&(h.intensity=p.intensity),h.name=t.createUniqueName(p.name||"light_"+n),r=Promise.resolve(h),t.cache.add(i,r),r}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,o=i.json.nodes[n],c=(o.extensions&&o.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(p){return i._getNodeRef(t.cache,c,p)})}}class Wd{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return mn}extendParams(n,t,i){const r=[];n.color=new nt(1,1,1),n.opacity=1;const o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const s=o.baseColorFactor;n.color.setRGB(s[0],s[1],s[2],vt),n.opacity=s[3]}o.baseColorTexture!==void 0&&r.push(i.assignTexture(n,"map",o.baseColorTexture,Tn))}return Promise.all(r)}}class Xd{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const r=this.parser.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=r.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}}class Kd{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Vt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],s=r.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&o.push(i.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&o.push(i.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(o.push(i.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){const c=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ct(c,c)}return Promise.all(o)}}class Yd{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Vt}extendMaterialParams(n,t){const r=this.parser.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=r.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class qd{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Vt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],s=r.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&o.push(i.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&o.push(i.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(o)}}class Zd{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Vt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[];t.sheenColor=new nt(0,0,0),t.sheenRoughness=0,t.sheen=1;const s=r.extensions[this.name];if(s.sheenColorFactor!==void 0){const c=s.sheenColorFactor;t.sheenColor.setRGB(c[0],c[1],c[2],vt)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&o.push(i.assignTexture(t,"sheenColorMap",s.sheenColorTexture,Tn)),s.sheenRoughnessTexture!==void 0&&o.push(i.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(o)}}class jd{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Vt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],s=r.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&o.push(i.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(o)}}class $d{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Vt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],s=r.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&o.push(i.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;const c=s.attenuationColor||[1,1,1];return t.attenuationColor=new nt().setRGB(c[0],c[1],c[2],vt),Promise.all(o)}}class Qd{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Vt}extendMaterialParams(n,t){const r=this.parser.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=r.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class Jd{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Vt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],s=r.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&o.push(i.assignTexture(t,"specularIntensityMap",s.specularTexture));const c=s.specularColorFactor||[1,1,1];return t.specularColor=new nt().setRGB(c[0],c[1],c[2],vt),s.specularColorTexture!==void 0&&o.push(i.assignTexture(t,"specularColorMap",s.specularColorTexture,Tn)),Promise.all(o)}}class ep{constructor(n){this.parser=n,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Vt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],s=r.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&o.push(i.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(o)}}class tp{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Vt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],s=r.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&o.push(i.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(o)}}class np{constructor(n){this.parser=n,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,r=i.textures[n];if(!r.extensions||!r.extensions[this.name])return null;const o=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,o.source,s)}}class ip{constructor(n){this.parser=n,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,r=i.json,o=r.textures[n];if(!o.extensions||!o.extensions[t])return null;const s=o.extensions[t],c=r.images[s.source];let p=i.textureLoader;if(c.uri){const h=i.options.manager.getHandler(c.uri);h!==null&&(p=h)}return i.loadTextureImage(n,s.source,p)}}class rp{constructor(n){this.parser=n,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,r=i.json,o=r.textures[n];if(!o.extensions||!o.extensions[t])return null;const s=o.extensions[t],c=r.images[s.source];let p=i.textureLoader;if(c.uri){const h=i.options.manager.getHandler(c.uri);h!==null&&(p=h)}return i.loadTextureImage(n,s.source,p)}}class op{constructor(n){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],o=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(c){const p=r.byteOffset||0,h=r.byteLength||0,m=r.count,f=r.byteStride,v=new Uint8Array(c,p,h);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(m,f,v,r.mode,r.filter).then(function(S){return S.buffer}):s.ready.then(function(){const S=new ArrayBuffer(m*f);return s.decodeGltfBuffer(new Uint8Array(S),m,f,v,r.mode,r.filter),S})})}else return null}}class ap{constructor(n){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const h of r.primitives)if(h.mode!==yt.TRIANGLES&&h.mode!==yt.TRIANGLE_STRIP&&h.mode!==yt.TRIANGLE_FAN&&h.mode!==void 0)return null;const s=i.extensions[this.name].attributes,c=[],p={};for(const h in s)c.push(this.parser.getDependency("accessor",s[h]).then(m=>(p[h]=m,p[h])));return c.length<1?null:(c.push(this.parser.createNodeMesh(n)),Promise.all(c).then(h=>{const m=h.pop(),f=m.isGroup?m.children:[m],v=h[0].count,S=[];for(const D of f){const L=new Kt,g=new ke,d=new oi,N=new ke(1,1,1),y=new Go(D.geometry,D.material,v);for(let C=0;C<v;C++)p.TRANSLATION&&g.fromBufferAttribute(p.TRANSLATION,C),p.ROTATION&&d.fromBufferAttribute(p.ROTATION,C),p.SCALE&&N.fromBufferAttribute(p.SCALE,C),y.setMatrixAt(C,L.compose(g,d,N));for(const C in p)if(C==="_COLOR_0"){const k=p[C];y.instanceColor=new Rs(k.array,k.itemSize,k.normalized)}else C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"&&D.geometry.setAttribute(C,p[C]);qi.prototype.copy.call(y,D),this.parser.assignFinalMaterial(y),S.push(y)}return m.isGroup?(m.clear(),m.add(...S),m):S[0]}))}}const jo="glTF",wn=12,po={JSON:1313821514,BIN:5130562};class sp{constructor(n){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,wn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jo)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-wn,o=new DataView(n,wn);let s=0;for(;s<r;){const c=o.getUint32(s,!0);s+=4;const p=o.getUint32(s,!0);if(s+=4,p===po.JSON){const h=new Uint8Array(n,wn+s,c);this.content=i.decode(h)}else if(p===po.BIN){const h=wn+s;this.body=n.slice(h,h+c)}s+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class cp{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,r=this.dracoLoader,o=n.extensions[this.name].bufferView,s=n.extensions[this.name].attributes,c={},p={},h={};for(const m in s){const f=zi[m]||m.toLowerCase();c[f]=s[m]}for(const m in n.attributes){const f=zi[m]||m.toLowerCase();if(s[m]!==void 0){const v=i.accessors[n.attributes[m]],S=Sn[v.componentType];h[f]=S.name,p[f]=v.normalized===!0}}return t.getDependency("bufferView",o).then(function(m){return new Promise(function(f,v){r.decodeDracoFile(m,function(S){for(const D in S.attributes){const L=S.attributes[D],g=p[D];g!==void 0&&(L.normalized=g)}f(S)},c,h,vt,v)})})}}class lp{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class fp{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class $o extends Vs{constructor(n,t,i,r){super(n,t,i,r)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=n*r*3+r;for(let s=0;s!==r;s++)t[s]=i[o+s];return t}interpolate_(n,t,i,r){const o=this.resultBuffer,s=this.sampleValues,c=this.valueSize,p=c*2,h=c*3,m=r-t,f=(i-t)/m,v=f*f,S=v*f,D=n*h,L=D-h,g=-2*S+3*v,d=S-v,N=1-g,y=d-v+f;for(let C=0;C!==c;C++){const k=s[L+C+c],I=s[L+C+p]*m,V=s[D+C+c],$=s[D+C]*m;o[C]=N*k+y*I+g*V+d*$}return o}}const up=new oi;class dp extends $o{interpolate_(n,t,i,r){const o=super.interpolate_(n,t,i,r);return up.fromArray(o).normalize().toArray(o),o}}const yt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Sn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ho={9728:an,9729:Ot,9984:To,9985:Qn,9986:Pn,9987:on},mo={33071:So,33648:Eo,10497:ii},Ri={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zi={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yt={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pp={CUBICSPLINE:void 0,LINEAR:zo,STEP:Gs},bi={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hp(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ai({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xn})),e.DefaultMaterial}function tn(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Bt(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function mp(e,n,t){let i=!1,r=!1,o=!1;for(let h=0,m=n.length;h<m;h++){const f=n[h];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(r=!0),f.COLOR_0!==void 0&&(o=!0),i&&r&&o)break}if(!i&&!r&&!o)return Promise.resolve(e);const s=[],c=[],p=[];for(let h=0,m=n.length;h<m;h++){const f=n[h];if(i){const v=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):e.attributes.position;s.push(v)}if(r){const v=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):e.attributes.normal;c.push(v)}if(o){const v=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):e.attributes.color;p.push(v)}}return Promise.all([Promise.all(s),Promise.all(c),Promise.all(p)]).then(function(h){const m=h[0],f=h[1],v=h[2];return i&&(e.morphAttributes.position=m),r&&(e.morphAttributes.normal=f),o&&(e.morphAttributes.color=v),e.morphTargetsRelative=!0,e})}function _p(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gp(e){let n;const t=e.extensions&&e.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+Ci(t.attributes):n=e.indices+":"+Ci(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)n+=":"+Ci(e.targets[i]);return n}function Ci(e){let n="";const t=Object.keys(e).sort();for(let i=0,r=t.length;i<r;i++)n+=t[i]+":"+e[t[i]]+";";return n}function Wi(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ep=new Kt;class Sp{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new Vd,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,o=!1,s=-1;if(typeof navigator<"u"){const c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;const p=c.match(/Version\/(\d+)/);r=i&&p?parseInt(p[1],10):-1,o=c.indexOf("Firefox")>-1,s=o?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||o&&s<98?this.textureLoader=new bs(this.options.manager):this.textureLoader=new Cs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,r=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(s){const c={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:i,userData:{}};return tn(o,c,r),Bt(c,r),Promise.all(i._invokeAll(function(p){return p.afterRoot&&p.afterRoot(c)})).then(function(){for(const p of c.scenes)p.updateMatrixWorld();n(c)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,o=t.length;r<o;r++){const s=t[r].joints;for(let c=0,p=s.length;c<p;c++)n[s[c]].isBone=!0}for(let r=0,o=n.length;r<o;r++){const s=n[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(i[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const r=i.clone(),o=(s,c)=>{const p=this.associations.get(s);p!=null&&this.associations.set(c,p);for(const[h,m]of s.children.entries())o(m,c.children[h])};return o(i,r),r.name+="_instance_"+n.uses[t]++,r}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=n(t[i]);if(r)return r}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const o=n(t[r]);o&&i.push(o)}return i}getDependency(n,t){const i=n+":"+t;let r=this.cache.get(i);if(!r){switch(n){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":r=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(n,t)}),!r)throw new Error("Unknown type: "+n);break}this.cache.add(i,r)}return r}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,r=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(o,s){return i.getDependency(n,s)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(o,s){i.load(Un.resolveURL(t.uri,r.path),o,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,o=t.byteOffset||0;return i.slice(o,o+r)})}loadAccessor(n){const t=this,i=this.json,r=this.json.accessors[n];if(r.bufferView===void 0&&r.sparse===void 0){const s=Ri[r.type],c=Sn[r.componentType],p=r.normalized===!0,h=new c(r.count*s);return Promise.resolve(new $t(h,s,p))}const o=[];return r.bufferView!==void 0?o.push(this.getDependency("bufferView",r.bufferView)):o.push(null),r.sparse!==void 0&&(o.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(o).then(function(s){const c=s[0],p=Ri[r.type],h=Sn[r.componentType],m=h.BYTES_PER_ELEMENT,f=m*p,v=r.byteOffset||0,S=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,D=r.normalized===!0;let L,g;if(S&&S!==f){const d=Math.floor(v/S),N="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count;let y=t.cache.get(N);y||(L=new h(c,d*S,r.count*S/m),y=new ws(L,S/m),t.cache.add(N,y)),g=new ks(y,p,v%S/m,D)}else c===null?L=new h(r.count*p):L=new h(c,v,r.count*p),g=new $t(L,p,D);if(r.sparse!==void 0){const d=Ri.SCALAR,N=Sn[r.sparse.indices.componentType],y=r.sparse.indices.byteOffset||0,C=r.sparse.values.byteOffset||0,k=new N(s[1],y,r.sparse.count*d),I=new h(s[2],C,r.sparse.count*p);c!==null&&(g=new $t(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let V=0,$=k.length;V<$;V++){const x=k[V];if(g.setX(x,I[V*p]),p>=2&&g.setY(x,I[V*p+1]),p>=3&&g.setZ(x,I[V*p+2]),p>=4&&g.setW(x,I[V*p+3]),p>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=D}return g})}loadTexture(n){const t=this.json,i=this.options,o=t.textures[n].source,s=t.images[o];let c=this.textureLoader;if(s.uri){const p=i.manager.getHandler(s.uri);p!==null&&(c=p)}return this.loadTextureImage(n,o,c)}loadTextureImage(n,t,i){const r=this,o=this.json,s=o.textures[n],c=o.images[t],p=(c.uri||c.bufferView)+":"+s.sampler;if(this.textureCache[p])return this.textureCache[p];const h=this.loadImageSource(t,i).then(function(m){m.flipY=!1,m.name=s.name||c.name||"",m.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(m.name=c.uri);const v=(o.samplers||{})[s.sampler]||{};return m.magFilter=ho[v.magFilter]||Ot,m.minFilter=ho[v.minFilter]||on,m.wrapS=mo[v.wrapS]||ii,m.wrapT=mo[v.wrapT]||ii,m.generateMipmaps=!m.isCompressedTexture&&m.minFilter!==an&&m.minFilter!==Ot,r.associations.set(m,{textures:n}),m}).catch(function(){return null});return this.textureCache[p]=h,h}loadImageSource(n,t){const i=this,r=this.json,o=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(f=>f.clone());const s=r.images[n],c=self.URL||self.webkitURL;let p=s.uri||"",h=!1;if(s.bufferView!==void 0)p=i.getDependency("bufferView",s.bufferView).then(function(f){h=!0;const v=new Blob([f],{type:s.mimeType});return p=c.createObjectURL(v),p});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const m=Promise.resolve(p).then(function(f){return new Promise(function(v,S){let D=v;t.isImageBitmapLoader===!0&&(D=function(L){const g=new Gi(L);g.needsUpdate=!0,v(g)}),t.load(Un.resolveURL(f,o.path),D,void 0,S)})}).then(function(f){return h===!0&&c.revokeObjectURL(p),Bt(f,s),f.userData.mimeType=s.mimeType||vp(s.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",p),f});return this.sourceCache[n]=m,m}assignTexture(n,t,i,r){const o=this;return this.getDependency("texture",i.index).then(function(s){if(!s)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(s=s.clone(),s.channel=i.texCoord),o.extensions[$e.KHR_TEXTURE_TRANSFORM]){const c=i.extensions!==void 0?i.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const p=o.associations.get(s);s=o.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(s,c),o.associations.set(s,p)}}return r!==void 0&&(s.colorSpace=r),n[t]=s,s})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const r=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(n.isPoints){const c="PointsMaterial:"+i.uuid;let p=this.cache.get(c);p||(p=new Ps,_i.prototype.copy.call(p,i),p.color.copy(i.color),p.map=i.map,p.sizeAttenuation=!1,this.cache.add(c,p)),i=p}else if(n.isLine){const c="LineBasicMaterial:"+i.uuid;let p=this.cache.get(c);p||(p=new Ls,_i.prototype.copy.call(p,i),p.color.copy(i.color),p.map=i.map,this.cache.add(c,p)),i=p}if(r||o||s){let c="ClonedMaterial:"+i.uuid+":";r&&(c+="derivative-tangents:"),o&&(c+="vertex-colors:"),s&&(c+="flat-shading:");let p=this.cache.get(c);p||(p=i.clone(),o&&(p.vertexColors=!0),s&&(p.flatShading=!0),r&&(p.normalScale&&(p.normalScale.y*=-1),p.clearcoatNormalScale&&(p.clearcoatNormalScale.y*=-1)),this.cache.add(c,p),this.associations.set(p,this.associations.get(i))),i=p}n.material=i}getMaterialType(){return ai}loadMaterial(n){const t=this,i=this.json,r=this.extensions,o=i.materials[n];let s;const c={},p=o.extensions||{},h=[];if(p[$e.KHR_MATERIALS_UNLIT]){const f=r[$e.KHR_MATERIALS_UNLIT];s=f.getMaterialType(),h.push(f.extendParams(c,o,t))}else{const f=o.pbrMetallicRoughness||{};if(c.color=new nt(1,1,1),c.opacity=1,Array.isArray(f.baseColorFactor)){const v=f.baseColorFactor;c.color.setRGB(v[0],v[1],v[2],vt),c.opacity=v[3]}f.baseColorTexture!==void 0&&h.push(t.assignTexture(c,"map",f.baseColorTexture,Tn)),c.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,c.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(c,"metalnessMap",f.metallicRoughnessTexture)),h.push(t.assignTexture(c,"roughnessMap",f.metallicRoughnessTexture))),s=this._invokeOne(function(v){return v.getMaterialType&&v.getMaterialType(n)}),h.push(Promise.all(this._invokeAll(function(v){return v.extendMaterialParams&&v.extendMaterialParams(n,c)})))}o.doubleSided===!0&&(c.side=Gt);const m=o.alphaMode||bi.OPAQUE;if(m===bi.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,m===bi.MASK&&(c.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&s!==mn&&(h.push(t.assignTexture(c,"normalMap",o.normalTexture)),c.normalScale=new ct(1,1),o.normalTexture.scale!==void 0)){const f=o.normalTexture.scale;c.normalScale.set(f,f)}if(o.occlusionTexture!==void 0&&s!==mn&&(h.push(t.assignTexture(c,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&s!==mn){const f=o.emissiveFactor;c.emissive=new nt().setRGB(f[0],f[1],f[2],vt)}return o.emissiveTexture!==void 0&&s!==mn&&h.push(t.assignTexture(c,"emissiveMap",o.emissiveTexture,Tn)),Promise.all(h).then(function(){const f=new s(c);return o.name&&(f.name=o.name),Bt(f,o),t.associations.set(f,{materials:n}),o.extensions&&tn(r,f,o),f})}createUniqueName(n){const t=ys.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,r=this.primitiveCache;function o(c){return i[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(p){return _o(p,c,t)})}const s=[];for(let c=0,p=n.length;c<p;c++){const h=n[c],m=gp(h),f=r[m];if(f)s.push(f.promise);else{let v;h.extensions&&h.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?v=o(h):v=_o(new si,h,t),r[m]={primitive:h,promise:v},s.push(v)}}return Promise.all(s)}loadMesh(n){const t=this,i=this.json,r=this.extensions,o=i.meshes[n],s=o.primitives,c=[];for(let p=0,h=s.length;p<h;p++){const m=s[p].material===void 0?hp(this.cache):this.getDependency("material",s[p].material);c.push(m)}return c.push(t.loadGeometries(s)),Promise.all(c).then(function(p){const h=p.slice(0,p.length-1),m=p[p.length-1],f=[];for(let S=0,D=m.length;S<D;S++){const L=m[S],g=s[S];let d;const N=h[S];if(g.mode===yt.TRIANGLES||g.mode===yt.TRIANGLE_STRIP||g.mode===yt.TRIANGLE_FAN||g.mode===void 0)d=o.isSkinnedMesh===!0?new Ds(L,N):new xt(L,N),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),g.mode===yt.TRIANGLE_STRIP?d.geometry=uo(d.geometry,ko):g.mode===yt.TRIANGLE_FAN&&(d.geometry=uo(d.geometry,ki));else if(g.mode===yt.LINES)d=new Us(L,N);else if(g.mode===yt.LINE_STRIP)d=new Is(L,N);else if(g.mode===yt.LINE_LOOP)d=new Ns(L,N);else if(g.mode===yt.POINTS)d=new Os(L,N);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(d.geometry.morphAttributes).length>0&&_p(d,o),d.name=t.createUniqueName(o.name||"mesh_"+n),Bt(d,o),g.extensions&&tn(r,d,g),t.assignFinalMaterial(d),f.push(d)}for(let S=0,D=f.length;S<D;S++)t.associations.set(f[S],{meshes:n,primitives:S});if(f.length===1)return o.extensions&&tn(r,f[0],o),f[0];const v=new gi;o.extensions&&tn(r,v,o),t.associations.set(v,{meshes:n});for(let S=0,D=f.length;S<D;S++)v.add(f[S]);return v})}loadCamera(n){let t;const i=this.json.cameras[n],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Dn(Bo.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Fo(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Bt(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let r=0,o=t.joints.length;r<o;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const o=r.pop(),s=r,c=[],p=[];for(let h=0,m=s.length;h<m;h++){const f=s[h];if(f){c.push(f);const v=new Kt;o!==null&&v.fromArray(o.array,h*16),p.push(v)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Fs(c,p)})}loadAnimation(n){const t=this.json,i=this,r=t.animations[n],o=r.name?r.name:"animation_"+n,s=[],c=[],p=[],h=[],m=[];for(let f=0,v=r.channels.length;f<v;f++){const S=r.channels[f],D=r.samplers[S.sampler],L=S.target,g=L.node,d=r.parameters!==void 0?r.parameters[D.input]:D.input,N=r.parameters!==void 0?r.parameters[D.output]:D.output;L.node!==void 0&&(s.push(this.getDependency("node",g)),c.push(this.getDependency("accessor",d)),p.push(this.getDependency("accessor",N)),h.push(D),m.push(L))}return Promise.all([Promise.all(s),Promise.all(c),Promise.all(p),Promise.all(h),Promise.all(m)]).then(function(f){const v=f[0],S=f[1],D=f[2],L=f[3],g=f[4],d=[];for(let y=0,C=v.length;y<C;y++){const k=v[y],I=S[y],V=D[y],$=L[y],x=g[y];if(k===void 0)continue;k.updateMatrix&&k.updateMatrix();const M=i._createAnimationTracks(k,I,V,$,x);if(M)for(let U=0;U<M.length;U++)d.push(M[U])}const N=new Bs(o,void 0,d);return Bt(N,r),N})}createNodeMesh(n){const t=this.json,i=this,r=t.nodes[n];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(o){const s=i._getNodeRef(i.meshCache,r.mesh,o);return r.weights!==void 0&&s.traverse(function(c){if(c.isMesh)for(let p=0,h=r.weights.length;p<h;p++)c.morphTargetInfluences[p]=r.weights[p]}),s})}loadNode(n){const t=this.json,i=this,r=t.nodes[n],o=i._loadNodeShallow(n),s=[],c=r.children||[];for(let h=0,m=c.length;h<m;h++)s.push(i.getDependency("node",c[h]));const p=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([o,Promise.all(s),p]).then(function(h){const m=h[0],f=h[1],v=h[2];v!==null&&m.traverse(function(S){S.isSkinnedMesh&&S.bind(v,Ep)});for(let S=0,D=f.length;S<D;S++)m.add(f[S]);return m})}_loadNodeShallow(n){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const o=t.nodes[n],s=o.name?r.createUniqueName(o.name):"",c=[],p=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(n)});return p&&c.push(p),o.camera!==void 0&&c.push(r.getDependency("camera",o.camera).then(function(h){return r._getNodeRef(r.cameraCache,o.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(n)}).forEach(function(h){c.push(h)}),this.nodeCache[n]=Promise.all(c).then(function(h){let m;if(o.isBone===!0?m=new Hs:h.length>1?m=new gi:h.length===1?m=h[0]:m=new qi,m!==h[0])for(let f=0,v=h.length;f<v;f++)m.add(h[f]);if(o.name&&(m.userData.name=o.name,m.name=s),Bt(m,o),o.extensions&&tn(i,m,o),o.matrix!==void 0){const f=new Kt;f.fromArray(o.matrix),m.applyMatrix4(f)}else o.translation!==void 0&&m.position.fromArray(o.translation),o.rotation!==void 0&&m.quaternion.fromArray(o.rotation),o.scale!==void 0&&m.scale.fromArray(o.scale);if(!r.associations.has(m))r.associations.set(m,{});else if(o.mesh!==void 0&&r.meshCache.refs[o.mesh]>1){const f=r.associations.get(m);r.associations.set(m,{...f})}return r.associations.get(m).nodes=n,m}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],r=this,o=new gi;i.name&&(o.name=r.createUniqueName(i.name)),Bt(o,i),i.extensions&&tn(t,o,i);const s=i.nodes||[],c=[];for(let p=0,h=s.length;p<h;p++)c.push(r.getDependency("node",s[p]));return Promise.all(c).then(function(p){for(let m=0,f=p.length;m<f;m++)o.add(p[m]);const h=m=>{const f=new Map;for(const[v,S]of r.associations)(v instanceof _i||v instanceof Gi)&&f.set(v,S);return m.traverse(v=>{const S=r.associations.get(v);S!=null&&f.set(v,S)}),f};return r.associations=h(o),o})}_createAnimationTracks(n,t,i,r,o){const s=[],c=n.name?n.name:n.uuid,p=[];Yt[o.path]===Yt.weights?n.traverse(function(v){v.morphTargetInfluences&&p.push(v.name?v.name:v.uuid)}):p.push(c);let h;switch(Yt[o.path]){case Yt.weights:h=Nr;break;case Yt.rotation:h=Or;break;case Yt.translation:case Yt.scale:h=Ir;break;default:i.itemSize===1?h=Nr:h=Ir;break}const m=r.interpolation!==void 0?pp[r.interpolation]:zo,f=this._getArrayFromAccessor(i);for(let v=0,S=p.length;v<S;v++){const D=new h(p[v]+"."+Yt[o.path],t.array,f,m);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(D),s.push(D)}return s}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=Wi(t.constructor),r=new Float32Array(t.length);for(let o=0,s=t.length;o<s;o++)r[o]=t[o]*i;t=r}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const r=this instanceof Or?dp:$o;return new r(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Tp(e,n,t){const i=n.attributes,r=new zs;if(i.POSITION!==void 0){const c=t.json.accessors[i.POSITION],p=c.min,h=c.max;if(p!==void 0&&h!==void 0){if(r.set(new ke(p[0],p[1],p[2]),new ke(h[0],h[1],h[2])),c.normalized){const m=Wi(Sn[c.componentType]);r.min.multiplyScalar(m),r.max.multiplyScalar(m)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=n.targets;if(o!==void 0){const c=new ke,p=new ke;for(let h=0,m=o.length;h<m;h++){const f=o[h];if(f.POSITION!==void 0){const v=t.json.accessors[f.POSITION],S=v.min,D=v.max;if(S!==void 0&&D!==void 0){if(p.setX(Math.max(Math.abs(S[0]),Math.abs(D[0]))),p.setY(Math.max(Math.abs(S[1]),Math.abs(D[1]))),p.setZ(Math.max(Math.abs(S[2]),Math.abs(D[2]))),v.normalized){const L=Wi(Sn[v.componentType]);p.multiplyScalar(L)}c.max(p)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(c)}e.boundingBox=r;const s=new Ws;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=s}function _o(e,n,t){const i=n.attributes,r=[];function o(s,c){return t.getDependency("accessor",s).then(function(p){e.setAttribute(c,p)})}for(const s in i){const c=zi[s]||s.toLowerCase();c in e.attributes||r.push(o(i[s],c))}if(n.indices!==void 0&&!e.index){const s=t.getDependency("accessor",n.indices).then(function(c){e.setIndex(c)});r.push(s)}return ht.workingColorSpace!==vt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Bt(e,n),Tp(e,n,t),Promise.all(r).then(function(){return n.targets!==void 0?mp(e,n.targets,t):e})}var Dt=Uint8Array,vn=Uint16Array,Mp=Int32Array,Qo=new Dt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Jo=new Dt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xp=new Dt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ea=function(e,n){for(var t=new vn(31),i=0;i<31;++i)t[i]=n+=1<<e[i-1];for(var r=new Mp(t[30]),i=1;i<30;++i)for(var o=t[i];o<t[i+1];++o)r[o]=o-t[i]<<5|i;return{b:t,r}},ta=ea(Qo,2),na=ta.b,Ap=ta.r;na[28]=258,Ap[258]=28;var Rp=ea(Jo,0),bp=Rp.b,Xi=new vn(32768);for(var ut=0;ut<32768;++ut){var qt=(ut&43690)>>1|(ut&21845)<<1;qt=(qt&52428)>>2|(qt&13107)<<2,qt=(qt&61680)>>4|(qt&3855)<<4,Xi[ut]=((qt&65280)>>8|(qt&255)<<8)>>1}var In=(function(e,n,t){for(var i=e.length,r=0,o=new vn(n);r<i;++r)e[r]&&++o[e[r]-1];var s=new vn(n);for(r=1;r<n;++r)s[r]=s[r-1]+o[r-1]<<1;var c;if(t){c=new vn(1<<n);var p=15-n;for(r=0;r<i;++r)if(e[r])for(var h=r<<4|e[r],m=n-e[r],f=s[e[r]-1]++<<m,v=f|(1<<m)-1;f<=v;++f)c[Xi[f]>>p]=h}else for(c=new vn(i),r=0;r<i;++r)e[r]&&(c[r]=Xi[s[e[r]-1]++]>>15-e[r]);return c}),Bn=new Dt(288);for(var ut=0;ut<144;++ut)Bn[ut]=8;for(var ut=144;ut<256;++ut)Bn[ut]=9;for(var ut=256;ut<280;++ut)Bn[ut]=7;for(var ut=280;ut<288;++ut)Bn[ut]=8;var ia=new Dt(32);for(var ut=0;ut<32;++ut)ia[ut]=5;var Cp=In(Bn,9,1),wp=In(ia,5,1),wi=function(e){for(var n=e[0],t=1;t<e.length;++t)e[t]>n&&(n=e[t]);return n},It=function(e,n,t){var i=n/8|0;return(e[i]|e[i+1]<<8)>>(n&7)&t},Pi=function(e,n){var t=n/8|0;return(e[t]|e[t+1]<<8|e[t+2]<<16)>>(n&7)},Pp=function(e){return(e+7)/8|0},Lp=function(e,n,t){return(t==null||t>e.length)&&(t=e.length),new Dt(e.subarray(n,t))},yp=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Nt=function(e,n,t){var i=new Error(n||yp[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,Nt),!t)throw i;return i},Dp=function(e,n,t,i){var r=e.length,o=0;if(!r||n.f&&!n.l)return t||new Dt(0);var s=!t,c=s||n.i!=2,p=n.i;s&&(t=new Dt(r*3));var h=function(Ye){var mt=t.length;if(Ye>mt){var w=new Dt(Math.max(mt*2,Ye));w.set(t),t=w}},m=n.f||0,f=n.p||0,v=n.b||0,S=n.l,D=n.d,L=n.m,g=n.n,d=r*8;do{if(!S){m=It(e,f,1);var N=It(e,f+1,3);if(f+=3,N)if(N==1)S=Cp,D=wp,L=9,g=5;else if(N==2){var I=It(e,f,31)+257,V=It(e,f+10,15)+4,$=I+It(e,f+5,31)+1;f+=14;for(var x=new Dt($),M=new Dt(19),U=0;U<V;++U)M[xp[U]]=It(e,f+U*3,7);f+=V*3;for(var K=wi(M),ie=(1<<K)-1,ee=In(M,K,1),U=0;U<$;){var oe=ee[It(e,f,ie)];f+=oe&15;var y=oe>>4;if(y<16)x[U++]=y;else{var Q=0,he=0;for(y==16?(he=3+It(e,f,3),f+=2,Q=x[U-1]):y==17?(he=3+It(e,f,7),f+=3):y==18&&(he=11+It(e,f,127),f+=7);he--;)x[U++]=Q}}var q=x.subarray(0,I),Te=x.subarray(I);L=wi(q),g=wi(Te),S=In(q,L,1),D=In(Te,g,1)}else Nt(1);else{var y=Pp(f)+4,C=e[y-4]|e[y-3]<<8,k=y+C;if(k>r){p&&Nt(0);break}c&&h(v+C),t.set(e.subarray(y,k),v),n.b=v+=C,n.p=f=k*8,n.f=m;continue}if(f>d){p&&Nt(0);break}}c&&h(v+131072);for(var be=(1<<L)-1,Ge=(1<<g)-1,We=f;;We=f){var Q=S[Pi(e,f)&be],Je=Q>>4;if(f+=Q&15,f>d){p&&Nt(0);break}if(Q||Nt(2),Je<256)t[v++]=Je;else if(Je==256){We=f,S=null;break}else{var it=Je-254;if(Je>264){var U=Je-257,Qe=Qo[U];it=It(e,f,(1<<Qe)-1)+na[U],f+=Qe}var W=D[Pi(e,f)&Ge],te=W>>4;W||Nt(3),f+=W&15;var Te=bp[te];if(te>3){var Qe=Jo[te];Te+=Pi(e,f)&(1<<Qe)-1,f+=Qe}if(f>d){p&&Nt(0);break}c&&h(v+131072);var Ee=v+it;if(v<Te){var Ne=o-Te,Pe=Math.min(Te,Ee);for(Ne+v<0&&Nt(3);v<Pe;++v)t[v]=i[Ne+v]}for(;v<Ee;++v)t[v]=t[v-Te]}}n.l=S,n.p=We,n.b=v,n.f=m,S&&(m=1,n.m=L,n.d=D,n.n=g)}while(!m);return v!=t.length&&s?Lp(t,0,v):t.subarray(0,v)},Up=new Dt(0),Ip=function(e,n){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&Nt(6,"invalid zlib data"),(e[1]>>5&1)==1&&Nt(6,"invalid zlib data: "+(e[1]&32?"need":"unexpected")+" dictionary"),(e[1]>>3&4)+2};function $n(e,n){return Dp(e.subarray(Ip(e),-4),{i:2},n,n)}var Np=typeof TextDecoder<"u"&&new TextDecoder,Op=0;try{Np.decode(Up,{stream:!0}),Op=1}catch{}function ra(e,n,t){const i=t.length-e-1;if(n>=t[i])return i-1;if(n<=t[e])return e;let r=e,o=i,s=Math.floor((r+o)/2);for(;n<t[s]||n>=t[s+1];)n<t[s]?o=s:r=s,s=Math.floor((r+o)/2);return s}function Fp(e,n,t,i){const r=[],o=[],s=[];r[0]=1;for(let c=1;c<=t;++c){o[c]=n-i[e+1-c],s[c]=i[e+c]-n;let p=0;for(let h=0;h<c;++h){const m=s[h+1],f=o[c-h],v=r[h]/(m+f);r[h]=p+m*v,p=f*v}r[c]=p}return r}function Bp(e,n,t,i){const r=ra(e,i,n),o=Fp(r,i,e,n),s=new Mt(0,0,0,0);for(let c=0;c<=e;++c){const p=t[r-e+c],h=o[c],m=p.w*h;s.x+=p.x*m,s.y+=p.y*m,s.z+=p.z*m,s.w+=p.w*h}return s}function Hp(e,n,t,i,r){const o=[];for(let f=0;f<=t;++f)o[f]=0;const s=[];for(let f=0;f<=i;++f)s[f]=o.slice(0);const c=[];for(let f=0;f<=t;++f)c[f]=o.slice(0);c[0][0]=1;const p=o.slice(0),h=o.slice(0);for(let f=1;f<=t;++f){p[f]=n-r[e+1-f],h[f]=r[e+f]-n;let v=0;for(let S=0;S<f;++S){const D=h[S+1],L=p[f-S];c[f][S]=D+L;const g=c[S][f-1]/c[f][S];c[S][f]=v+D*g,v=L*g}c[f][f]=v}for(let f=0;f<=t;++f)s[0][f]=c[f][t];for(let f=0;f<=t;++f){let v=0,S=1;const D=[];for(let L=0;L<=t;++L)D[L]=o.slice(0);D[0][0]=1;for(let L=1;L<=i;++L){let g=0;const d=f-L,N=t-L;f>=L&&(D[S][0]=D[v][0]/c[N+1][d],g=D[S][0]*c[d][N]);const y=d>=-1?1:-d,C=f-1<=N?L-1:t-f;for(let I=y;I<=C;++I)D[S][I]=(D[v][I]-D[v][I-1])/c[N+1][d+I],g+=D[S][I]*c[d+I][N];f<=N&&(D[S][L]=-D[v][L-1]/c[N+1][f],g+=D[S][L]*c[f][N]),s[L][f]=g;const k=v;v=S,S=k}}let m=t;for(let f=1;f<=i;++f){for(let v=0;v<=t;++v)s[f][v]*=m;m*=t-f}return s}function Gp(e,n,t,i,r){const o=r<e?r:e,s=[],c=ra(e,i,n),p=Hp(c,i,e,o,n),h=[];for(let m=0;m<t.length;++m){const f=t[m].clone(),v=f.w;f.x*=v,f.y*=v,f.z*=v,h[m]=f}for(let m=0;m<=o;++m){const f=h[c-e].clone().multiplyScalar(p[m][0]);for(let v=1;v<=e;++v)f.add(h[c-e+v].clone().multiplyScalar(p[m][v]));s[m]=f}for(let m=o+1;m<=r+1;++m)s[m]=new Mt(0,0,0);return s}function kp(e,n){let t=1;for(let r=2;r<=e;++r)t*=r;let i=1;for(let r=2;r<=n;++r)i*=r;for(let r=2;r<=e-n;++r)i*=r;return t/i}function Vp(e){const n=e.length,t=[],i=[];for(let o=0;o<n;++o){const s=e[o];t[o]=new ke(s.x,s.y,s.z),i[o]=s.w}const r=[];for(let o=0;o<n;++o){const s=t[o].clone();for(let c=1;c<=o;++c)s.sub(r[o-c].clone().multiplyScalar(kp(o,c)*i[c]));r[o]=s.divideScalar(i[0])}return r}function zp(e,n,t,i,r){const o=Gp(e,n,t,i,r);return Vp(o)}class jp extends Xs{constructor(n,t,i,r,o){super();const s=t?t.length-1:0,c=i?i.length:0;this.degree=n,this.knots=t,this.controlPoints=[],this.startKnot=r||0,this.endKnot=o||s;for(let p=0;p<c;++p){const h=i[p];this.controlPoints[p]=new Mt(h.x,h.y,h.z,h.w)}}getPoint(n,t=new ke){const i=t,r=this.knots[this.startKnot]+n*(this.knots[this.endKnot]-this.knots[this.startKnot]),o=Bp(this.degree,this.knots,this.controlPoints,r);return o.w!==1&&o.divideScalar(o.w),i.set(o.x,o.y,o.z)}getTangent(n,t=new ke){const i=t,r=this.knots[0]+n*(this.knots[this.knots.length-1]-this.knots[0]),o=zp(this.degree,this.knots,this.controlPoints,r,1);return i.copy(o[1]).normalize(),i}toJSON(){const n=super.toJSON();return n.degree=this.degree,n.knots=[...this.knots],n.controlPoints=this.controlPoints.map(t=>t.toArray()),n.startKnot=this.startKnot,n.endKnot=this.endKnot,n}fromJSON(n){return super.fromJSON(n),this.degree=n.degree,this.knots=[...n.knots],this.controlPoints=n.controlPoints.map(t=>new Mt(t[0],t[1],t[2],t[3])),this.startKnot=n.startKnot,this.endKnot=n.endKnot,this}}class $p extends Ks{constructor(n){super(n),this.type=Zt,this.outputFormat=At}parse(n){const x=Math.pow(2.7182818,2.2);function M(l,a){let u=0;for(let A=0;A<65536;++A)(A==0||l[A>>3]&1<<(A&7))&&(a[u++]=A);const E=u-1;for(;u<65536;)a[u++]=0;return E}function U(l){for(let a=0;a<16384;a++)l[a]={},l[a].len=0,l[a].lit=0,l[a].p=null}const K={l:0,c:0,lc:0};function ie(l,a,u,E,A){for(;u<l;)a=a<<8|we(E,A),u+=8;u-=l,K.l=a>>u&(1<<l)-1,K.c=a,K.lc=u}const ee=new Array(59);function oe(l){for(let u=0;u<=58;++u)ee[u]=0;for(let u=0;u<65537;++u)ee[l[u]]+=1;let a=0;for(let u=58;u>0;--u){const E=a+ee[u]>>1;ee[u]=a,a=E}for(let u=0;u<65537;++u){const E=l[u];E>0&&(l[u]=E|ee[E]++<<6)}}function Q(l,a,u,E,A,R){const T=a;let B=0,F=0;for(;E<=A;E++){if(T.value-a.value>u)return!1;ie(6,B,F,l,T);const O=K.l;if(B=K.c,F=K.lc,R[E]=O,O==63){if(T.value-a.value>u)throw new Error("Something wrong with hufUnpackEncTable");ie(8,B,F,l,T);let G=K.l+6;if(B=K.c,F=K.lc,E+G>A+1)throw new Error("Something wrong with hufUnpackEncTable");for(;G--;)R[E++]=0;E--}else if(O>=59){let G=O-59+2;if(E+G>A+1)throw new Error("Something wrong with hufUnpackEncTable");for(;G--;)R[E++]=0;E--}}oe(R)}function he(l){return l&63}function q(l){return l>>6}function Te(l,a,u,E){for(;a<=u;a++){const A=q(l[a]),R=he(l[a]);if(A>>R)throw new Error("Invalid table entry");if(R>14){const T=E[A>>R-14];if(T.len)throw new Error("Invalid table entry");if(T.lit++,T.p){const B=T.p;T.p=new Array(T.lit);for(let F=0;F<T.lit-1;++F)T.p[F]=B[F]}else T.p=new Array(1);T.p[T.lit-1]=a}else if(R){let T=0;for(let B=1<<14-R;B>0;B--){const F=E[(A<<14-R)+T];if(F.len||F.p)throw new Error("Invalid table entry");F.len=R,F.lit=a,T++}}}return!0}const be={c:0,lc:0};function Ge(l,a,u,E){l=l<<8|we(u,E),a+=8,be.c=l,be.lc=a}const We={c:0,lc:0};function Je(l,a,u,E,A,R,T,B,F){if(l==a){E<8&&(Ge(u,E,A,R),u=be.c,E=be.lc),E-=8;let O=u>>E;if(O=new Uint8Array([O])[0],B.value+O>F)return!1;const G=T[B.value-1];for(;O-- >0;)T[B.value++]=G}else if(B.value<F)T[B.value++]=l;else return!1;We.c=u,We.lc=E}function it(l){return l&65535}function Qe(l){const a=it(l);return a>32767?a-65536:a}const W={a:0,b:0};function te(l,a){const u=Qe(l),A=Qe(a),R=u+(A&1)+(A>>1),T=R,B=R-A;W.a=T,W.b=B}function Ee(l,a){const u=it(l),E=it(a),A=u-(E>>1)&65535,R=E+A-32768&65535;W.a=R,W.b=A}function Ne(l,a,u,E,A,R,T){const B=T<16384,F=u>A?A:u;let O=1,G,Z;for(;O<=F;)O<<=1;for(O>>=1,G=O,O>>=1;O>=1;){Z=0;const X=Z+R*(A-G),ne=R*O,de=R*G,ae=E*O,ce=E*G;let ge,pe,Ie,Ue;for(;Z<=X;Z+=de){let Ke=Z;const Oe=Z+E*(u-G);for(;Ke<=Oe;Ke+=ce){const je=Ke+ae,pt=Ke+ne,Be=pt+ae;B?(te(l[Ke+a],l[pt+a]),ge=W.a,Ie=W.b,te(l[je+a],l[Be+a]),pe=W.a,Ue=W.b,te(ge,pe),l[Ke+a]=W.a,l[je+a]=W.b,te(Ie,Ue),l[pt+a]=W.a,l[Be+a]=W.b):(Ee(l[Ke+a],l[pt+a]),ge=W.a,Ie=W.b,Ee(l[je+a],l[Be+a]),pe=W.a,Ue=W.b,Ee(ge,pe),l[Ke+a]=W.a,l[je+a]=W.b,Ee(Ie,Ue),l[pt+a]=W.a,l[Be+a]=W.b)}if(u&O){const je=Ke+ne;B?te(l[Ke+a],l[je+a]):Ee(l[Ke+a],l[je+a]),ge=W.a,l[je+a]=W.b,l[Ke+a]=ge}}if(A&O){let Ke=Z;const Oe=Z+E*(u-G);for(;Ke<=Oe;Ke+=ce){const je=Ke+ae;B?te(l[Ke+a],l[je+a]):Ee(l[Ke+a],l[je+a]),ge=W.a,l[je+a]=W.b,l[Ke+a]=ge}}G=O,O>>=1}return Z}function Pe(l,a,u,E,A,R,T,B,F){let O=0,G=0;const Z=T,X=Math.trunc(E.value+(A+7)/8);for(;E.value<X;)for(Ge(O,G,u,E),O=be.c,G=be.lc;G>=14;){const de=O>>G-14&16383,ae=a[de];if(ae.len)G-=ae.len,Je(ae.lit,R,O,G,u,E,B,F,Z),O=We.c,G=We.lc;else{if(!ae.p)throw new Error("hufDecode issues");let ce;for(ce=0;ce<ae.lit;ce++){const ge=he(l[ae.p[ce]]);for(;G<ge&&E.value<X;)Ge(O,G,u,E),O=be.c,G=be.lc;if(G>=ge&&q(l[ae.p[ce]])==(O>>G-ge&(1<<ge)-1)){G-=ge,Je(ae.p[ce],R,O,G,u,E,B,F,Z),O=We.c,G=We.lc;break}}if(ce==ae.lit)throw new Error("hufDecode issues")}}const ne=8-A&7;for(O>>=ne,G-=ne;G>0;){const de=a[O<<14-G&16383];if(de.len)G-=de.len,Je(de.lit,R,O,G,u,E,B,F,Z),O=We.c,G=We.lc;else throw new Error("hufDecode issues")}return!0}function Ye(l,a,u,E,A,R){const T={value:0},B=u.value,F=Re(a,u),O=Re(a,u);u.value+=4;const G=Re(a,u);if(u.value+=4,F<0||F>=65537||O<0||O>=65537)throw new Error("Something wrong with HUF_ENCSIZE");const Z=new Array(65537),X=new Array(16384);U(X);const ne=E-(u.value-B);if(Q(l,u,ne,F,O,Z),G>8*(E-(u.value-B)))throw new Error("Something wrong with hufUncompress");Te(Z,F,O,X),Pe(Z,X,l,u,G,O,R,A,T)}function mt(l,a,u){for(let E=0;E<u;++E)a[E]=l[a[E]]}function w(l){for(let a=1;a<l.length;a++){const u=l[a-1]+l[a]-128;l[a]=u}}function at(l,a){let u=0,E=Math.floor((l.length+1)/2),A=0;const R=l.length-1;for(;!(A>R||(a[A++]=l[u++],A>R));)a[A++]=l[E++]}function Ve(l){let a=l.byteLength;const u=new Array;let E=0;const A=new DataView(l);for(;a>0;){const R=A.getInt8(E++);if(R<0){const T=-R;a-=T+1;for(let B=0;B<T;B++)u.push(A.getUint8(E++))}else{const T=R;a-=2;const B=A.getUint8(E++);for(let F=0;F<T+1;F++)u.push(B)}}return u}function Fe(l,a,u,E,A,R){let T=new DataView(R.buffer);const B=u[l.idx[0]].width,F=u[l.idx[0]].height,O=3,G=Math.floor(B/8),Z=Math.ceil(B/8),X=Math.ceil(F/8),ne=B-(Z-1)*8,de=F-(X-1)*8,ae={value:0},ce=new Array(O),ge=new Array(O),pe=new Array(O),Ie=new Array(O),Ue=new Array(O);for(let Oe=0;Oe<O;++Oe)Ue[Oe]=a[l.idx[Oe]],ce[Oe]=Oe<1?0:ce[Oe-1]+Z*X,ge[Oe]=new Float32Array(64),pe[Oe]=new Uint16Array(64),Ie[Oe]=new Uint16Array(Z*64);for(let Oe=0;Oe<X;++Oe){let je=8;Oe==X-1&&(je=de);let pt=8;for(let He=0;He<Z;++He){He==Z-1&&(pt=ne);for(let Ze=0;Ze<O;++Ze)pe[Ze].fill(0),pe[Ze][0]=A[ce[Ze]++],st(ae,E,pe[Ze]),Me(pe[Ze],ge[Ze]),Xe(ge[Ze]);_t(ge);for(let Ze=0;Ze<O;++Ze)dt(ge[Ze],Ie[Ze],He*64)}let Be=0;for(let He=0;He<O;++He){const Ze=u[l.idx[He]].type;for(let lt=8*Oe;lt<8*Oe+je;++lt){Be=Ue[He][lt];for(let gt=0;gt<G;++gt){const Rt=gt*64+(lt&7)*8;T.setUint16(Be+0*Ze,Ie[He][Rt+0],!0),T.setUint16(Be+2*Ze,Ie[He][Rt+1],!0),T.setUint16(Be+4*Ze,Ie[He][Rt+2],!0),T.setUint16(Be+6*Ze,Ie[He][Rt+3],!0),T.setUint16(Be+8*Ze,Ie[He][Rt+4],!0),T.setUint16(Be+10*Ze,Ie[He][Rt+5],!0),T.setUint16(Be+12*Ze,Ie[He][Rt+6],!0),T.setUint16(Be+14*Ze,Ie[He][Rt+7],!0),Be+=16*Ze}}if(G!=Z)for(let lt=8*Oe;lt<8*Oe+je;++lt){const gt=Ue[He][lt]+8*G*2*Ze,Rt=G*64+(lt&7)*8;for(let Lt=0;Lt<pt;++Lt)T.setUint16(gt+Lt*2*Ze,Ie[He][Rt+Lt],!0)}}}const Ke=new Uint16Array(B);T=new DataView(R.buffer);for(let Oe=0;Oe<O;++Oe){u[l.idx[Oe]].decoded=!0;const je=u[l.idx[Oe]].type;if(u[Oe].type==2)for(let pt=0;pt<F;++pt){const Be=Ue[Oe][pt];for(let He=0;He<B;++He)Ke[He]=T.getUint16(Be+He*2*je,!0);for(let He=0;He<B;++He)T.setFloat32(Be+He*2*je,z(Ke[He]),!0)}}}function Ae(l,a,u,E,A,R){const T=new DataView(R.buffer),B=u[l],F=B.width,O=B.height,G=Math.ceil(F/8),Z=Math.ceil(O/8),X=Math.floor(F/8),ne=F-(G-1)*8,de=O-(Z-1)*8,ae={value:0};let ce=0;const ge=new Float32Array(64),pe=new Uint16Array(64),Ie=new Uint16Array(G*64);for(let Ue=0;Ue<Z;++Ue){let Ke=8;Ue==Z-1&&(Ke=de);for(let Oe=0;Oe<G;++Oe)pe.fill(0),pe[0]=A[ce++],st(ae,E,pe),Me(pe,ge),Xe(ge),dt(ge,Ie,Oe*64);for(let Oe=8*Ue;Oe<8*Ue+Ke;++Oe){let je=a[l][Oe];for(let pt=0;pt<X;++pt){const Be=pt*64+(Oe&7)*8;for(let He=0;He<8;++He)T.setUint16(je+He*2*B.type,Ie[Be+He],!0);je+=16*B.type}if(G!=X){const pt=X*64+(Oe&7)*8;for(let Be=0;Be<ne;++Be)T.setUint16(je+Be*2*B.type,Ie[pt+Be],!0)}}}B.decoded=!0}function st(l,a,u){let E,A=1;for(;A<64;)E=a[l.value],E==65280?A=64:E>>8==255?A+=E&255:(u[A]=E,A++),l.value++}function Me(l,a){a[0]=z(l[0]),a[1]=z(l[1]),a[2]=z(l[5]),a[3]=z(l[6]),a[4]=z(l[14]),a[5]=z(l[15]),a[6]=z(l[27]),a[7]=z(l[28]),a[8]=z(l[2]),a[9]=z(l[4]),a[10]=z(l[7]),a[11]=z(l[13]),a[12]=z(l[16]),a[13]=z(l[26]),a[14]=z(l[29]),a[15]=z(l[42]),a[16]=z(l[3]),a[17]=z(l[8]),a[18]=z(l[12]),a[19]=z(l[17]),a[20]=z(l[25]),a[21]=z(l[30]),a[22]=z(l[41]),a[23]=z(l[43]),a[24]=z(l[9]),a[25]=z(l[11]),a[26]=z(l[18]),a[27]=z(l[24]),a[28]=z(l[31]),a[29]=z(l[40]),a[30]=z(l[44]),a[31]=z(l[53]),a[32]=z(l[10]),a[33]=z(l[19]),a[34]=z(l[23]),a[35]=z(l[32]),a[36]=z(l[39]),a[37]=z(l[45]),a[38]=z(l[52]),a[39]=z(l[54]),a[40]=z(l[20]),a[41]=z(l[22]),a[42]=z(l[33]),a[43]=z(l[38]),a[44]=z(l[46]),a[45]=z(l[51]),a[46]=z(l[55]),a[47]=z(l[60]),a[48]=z(l[21]),a[49]=z(l[34]),a[50]=z(l[37]),a[51]=z(l[47]),a[52]=z(l[50]),a[53]=z(l[56]),a[54]=z(l[59]),a[55]=z(l[61]),a[56]=z(l[35]),a[57]=z(l[36]),a[58]=z(l[48]),a[59]=z(l[49]),a[60]=z(l[57]),a[61]=z(l[58]),a[62]=z(l[62]),a[63]=z(l[63])}function Xe(l){const a=.5*Math.cos(.7853975),u=.5*Math.cos(3.14159/16),E=.5*Math.cos(3.14159/8),A=.5*Math.cos(3*3.14159/16),R=.5*Math.cos(5*3.14159/16),T=.5*Math.cos(3*3.14159/8),B=.5*Math.cos(7*3.14159/16),F=new Array(4),O=new Array(4),G=new Array(4),Z=new Array(4);for(let X=0;X<8;++X){const ne=X*8;F[0]=E*l[ne+2],F[1]=T*l[ne+2],F[2]=E*l[ne+6],F[3]=T*l[ne+6],O[0]=u*l[ne+1]+A*l[ne+3]+R*l[ne+5]+B*l[ne+7],O[1]=A*l[ne+1]-B*l[ne+3]-u*l[ne+5]-R*l[ne+7],O[2]=R*l[ne+1]-u*l[ne+3]+B*l[ne+5]+A*l[ne+7],O[3]=B*l[ne+1]-R*l[ne+3]+A*l[ne+5]-u*l[ne+7],G[0]=a*(l[ne+0]+l[ne+4]),G[3]=a*(l[ne+0]-l[ne+4]),G[1]=F[0]+F[3],G[2]=F[1]-F[2],Z[0]=G[0]+G[1],Z[1]=G[3]+G[2],Z[2]=G[3]-G[2],Z[3]=G[0]-G[1],l[ne+0]=Z[0]+O[0],l[ne+1]=Z[1]+O[1],l[ne+2]=Z[2]+O[2],l[ne+3]=Z[3]+O[3],l[ne+4]=Z[3]-O[3],l[ne+5]=Z[2]-O[2],l[ne+6]=Z[1]-O[1],l[ne+7]=Z[0]-O[0]}for(let X=0;X<8;++X)F[0]=E*l[16+X],F[1]=T*l[16+X],F[2]=E*l[48+X],F[3]=T*l[48+X],O[0]=u*l[8+X]+A*l[24+X]+R*l[40+X]+B*l[56+X],O[1]=A*l[8+X]-B*l[24+X]-u*l[40+X]-R*l[56+X],O[2]=R*l[8+X]-u*l[24+X]+B*l[40+X]+A*l[56+X],O[3]=B*l[8+X]-R*l[24+X]+A*l[40+X]-u*l[56+X],G[0]=a*(l[X]+l[32+X]),G[3]=a*(l[X]-l[32+X]),G[1]=F[0]+F[3],G[2]=F[1]-F[2],Z[0]=G[0]+G[1],Z[1]=G[3]+G[2],Z[2]=G[3]-G[2],Z[3]=G[0]-G[1],l[0+X]=Z[0]+O[0],l[8+X]=Z[1]+O[1],l[16+X]=Z[2]+O[2],l[24+X]=Z[3]+O[3],l[32+X]=Z[3]-O[3],l[40+X]=Z[2]-O[2],l[48+X]=Z[1]-O[1],l[56+X]=Z[0]-O[0]}function _t(l){for(let a=0;a<64;++a){const u=l[0][a],E=l[1][a],A=l[2][a];l[0][a]=u+1.5747*A,l[1][a]=u-.1873*E-.4682*A,l[2][a]=u+1.8556*E}}function dt(l,a,u){for(let E=0;E<64;++E)a[u+E]=Fr.toHalfFloat(b(l[E]))}function b(l){return l<=1?Math.sign(l)*Math.pow(Math.abs(l),2.2):Math.sign(l)*Math.pow(x,Math.abs(l)-1)}function _(l){return new DataView(l.array.buffer,l.offset.value,l.size)}function H(l){const a=l.viewer.buffer.slice(l.offset.value,l.offset.value+l.size),u=new Uint8Array(Ve(a)),E=new Uint8Array(u.length);return w(u),at(u,E),new DataView(E.buffer)}function j(l){const a=l.array.slice(l.offset.value,l.offset.value+l.size),u=$n(a),E=new Uint8Array(u.length);return w(u),at(u,E),new DataView(E.buffer)}function re(l){const a=l.viewer,u={value:l.offset.value},E=new Uint16Array(l.columns*l.lines*(l.inputChannels.length*l.type)),A=new Uint8Array(8192);let R=0;const T=new Array(l.inputChannels.length);for(let de=0,ae=l.inputChannels.length;de<ae;de++)T[de]={},T[de].start=R,T[de].end=T[de].start,T[de].nx=l.columns,T[de].ny=l.lines,T[de].size=l.type,R+=T[de].nx*T[de].ny*T[de].size;const B=Se(a,u),F=Se(a,u);if(F>=8192)throw new Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(B<=F)for(let de=0;de<F-B+1;de++)A[de+B]=_e(a,u);const O=new Uint16Array(65536),G=M(A,O),Z=Re(a,u);Ye(l.array,a,u,Z,E,R);for(let de=0;de<l.inputChannels.length;++de){const ae=T[de];for(let ce=0;ce<T[de].size;++ce)Ne(E,ae.start+ce,ae.nx,ae.size,ae.ny,ae.nx*ae.size,G)}mt(O,E,R);let X=0;const ne=new Uint8Array(E.buffer.byteLength);for(let de=0;de<l.lines;de++)for(let ae=0;ae<l.inputChannels.length;ae++){const ce=T[ae],ge=ce.nx*ce.size,pe=new Uint8Array(E.buffer,ce.end*2,ge*2);ne.set(pe,X),X+=ge*2,ce.end+=ge}return new DataView(ne.buffer)}function Y(l){const a=l.array.slice(l.offset.value,l.offset.value+l.size),u=$n(a),E=l.inputChannels.length*l.lines*l.columns*l.totalBytes,A=new ArrayBuffer(E),R=new DataView(A);let T=0,B=0;const F=new Array(4);for(let O=0;O<l.lines;O++)for(let G=0;G<l.inputChannels.length;G++){let Z=0;switch(l.inputChannels[G].pixelType){case 1:F[0]=T,F[1]=F[0]+l.columns,T=F[1]+l.columns;for(let ne=0;ne<l.columns;++ne){const de=u[F[0]++]<<8|u[F[1]++];Z+=de,R.setUint16(B,Z,!0),B+=2}break;case 2:F[0]=T,F[1]=F[0]+l.columns,F[2]=F[1]+l.columns,T=F[2]+l.columns;for(let ne=0;ne<l.columns;++ne){const de=u[F[0]++]<<24|u[F[1]++]<<16|u[F[2]++]<<8;Z+=de,R.setUint32(B,Z,!0),B+=4}break}}return R}function Le(l){const a=l.viewer,u={value:l.offset.value},E=new Uint8Array(l.columns*l.lines*(l.inputChannels.length*l.type*2)),A={version:De(a,u),unknownUncompressedSize:De(a,u),unknownCompressedSize:De(a,u),acCompressedSize:De(a,u),dcCompressedSize:De(a,u),rleCompressedSize:De(a,u),rleUncompressedSize:De(a,u),rleRawSize:De(a,u),totalAcUncompressedCount:De(a,u),totalDcUncompressedCount:De(a,u),acCompression:De(a,u)};if(A.version<2)throw new Error("EXRLoader.parse: "+Wt.compression+" version "+A.version+" is unsupported");const R=new Array;let T=Se(a,u)-2;for(;T>0;){const ae=ue(a.buffer,u),ce=_e(a,u),ge=ce>>2&3,pe=(ce>>4)-1,Ie=new Int8Array([pe])[0],Ue=_e(a,u);R.push({name:ae,index:Ie,type:Ue,compression:ge}),T-=ae.length+3}const B=Wt.channels,F=new Array(l.inputChannels.length);for(let ae=0;ae<l.inputChannels.length;++ae){const ce=F[ae]={},ge=B[ae];ce.name=ge.name,ce.compression=0,ce.decoded=!1,ce.type=ge.pixelType,ce.pLinear=ge.pLinear,ce.width=l.columns,ce.height=l.lines}const O={idx:new Array(3)};for(let ae=0;ae<l.inputChannels.length;++ae){const ce=F[ae];for(let ge=0;ge<R.length;++ge){const pe=R[ge];ce.name==pe.name&&(ce.compression=pe.compression,pe.index>=0&&(O.idx[pe.index]=ae),ce.offset=ae)}}let G,Z,X;if(A.acCompressedSize>0)switch(A.acCompression){case 0:G=new Uint16Array(A.totalAcUncompressedCount),Ye(l.array,a,u,A.acCompressedSize,G,A.totalAcUncompressedCount);break;case 1:const ae=l.array.slice(u.value,u.value+A.totalAcUncompressedCount),ce=$n(ae);G=new Uint16Array(ce.buffer),u.value+=A.totalAcUncompressedCount;break}if(A.dcCompressedSize>0){const ae={array:l.array,offset:u,size:A.dcCompressedSize};Z=new Uint16Array(j(ae).buffer),u.value+=A.dcCompressedSize}if(A.rleRawSize>0){const ae=l.array.slice(u.value,u.value+A.rleCompressedSize),ce=$n(ae);X=Ve(ce.buffer),u.value+=A.rleCompressedSize}let ne=0;const de=new Array(F.length);for(let ae=0;ae<de.length;++ae)de[ae]=new Array;for(let ae=0;ae<l.lines;++ae)for(let ce=0;ce<F.length;++ce)de[ce].push(ne),ne+=F[ce].width*l.type*2;O.idx[0]!==void 0&&F[O.idx[0]]&&Fe(O,de,F,G,Z,E);for(let ae=0;ae<F.length;++ae){const ce=F[ae];if(!ce.decoded)switch(ce.compression){case 2:let ge=0,pe=0;for(let Ie=0;Ie<l.lines;++Ie){let Ue=de[ae][ge];for(let Ke=0;Ke<ce.width;++Ke){for(let Oe=0;Oe<2*ce.type;++Oe)E[Ue++]=X[pe+Oe*ce.width*ce.height];pe++}ge++}break;case 1:Ae(ae,de,F,G,Z,E);break;default:throw new Error("EXRLoader.parse: unsupported channel compression")}}return new DataView(E.buffer)}function ue(l,a){const u=new Uint8Array(l);let E=0;for(;u[a.value+E]!=0;)E+=1;const A=new TextDecoder().decode(u.slice(a.value,a.value+E));return a.value=a.value+E+1,A}function Ce(l,a,u){const E=new TextDecoder().decode(new Uint8Array(l).slice(a.value,a.value+u));return a.value=a.value+u,E}function ye(l,a){const u=me(l,a),E=Re(l,a);return[u,E]}function le(l,a){const u=Re(l,a),E=Re(l,a);return[u,E]}function me(l,a){const u=l.getInt32(a.value,!0);return a.value=a.value+4,u}function Re(l,a){const u=l.getUint32(a.value,!0);return a.value=a.value+4,u}function we(l,a){const u=l[a.value];return a.value=a.value+1,u}function _e(l,a){const u=l.getUint8(a.value);return a.value=a.value+1,u}const De=function(l,a){let u;return"getBigInt64"in DataView.prototype?u=Number(l.getBigInt64(a.value,!0)):u=l.getUint32(a.value+4,!0)+Number(l.getUint32(a.value,!0)<<32),a.value+=8,u};function P(l,a){const u=l.getFloat32(a.value,!0);return a.value+=4,u}function fe(l,a){return Fr.toHalfFloat(P(l,a))}function z(l){const a=(l&31744)>>10,u=l&1023;return(l>>15?-1:1)*(a?a===31?u?NaN:1/0:Math.pow(2,a-15)*(1+u/1024):6103515625e-14*(u/1024))}function Se(l,a){const u=l.getUint16(a.value,!0);return a.value+=2,u}function se(l,a){return z(Se(l,a))}function J(l,a,u,E){const A=u.value,R=[];for(;u.value<A+E-1;){const T=ue(a,u),B=me(l,u),F=_e(l,u);u.value+=3;const O=me(l,u),G=me(l,u);R.push({name:T,pixelType:B,pLinear:F,xSampling:O,ySampling:G})}return u.value+=1,R}function xe(l,a){const u=P(l,a),E=P(l,a),A=P(l,a),R=P(l,a),T=P(l,a),B=P(l,a),F=P(l,a),O=P(l,a);return{redX:u,redY:E,greenX:A,greenY:R,blueX:T,blueY:B,whiteX:F,whiteY:O}}function ze(l,a){const u=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],E=_e(l,a);return u[E]}function rt(l,a){const u=me(l,a),E=me(l,a),A=me(l,a),R=me(l,a);return{xMin:u,yMin:E,xMax:A,yMax:R}}function et(l,a){const u=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],E=_e(l,a);return u[E]}function Ut(l,a){const u=["ENVMAP_LATLONG","ENVMAP_CUBE"],E=_e(l,a);return u[E]}function Pt(l,a){const u=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],E=["ROUND_DOWN","ROUND_UP"],A=Re(l,a),R=Re(l,a),T=_e(l,a);return{xSize:A,ySize:R,levelMode:u[T&15],roundingMode:E[T>>4]}}function Hn(l,a){const u=P(l,a),E=P(l,a);return[u,E]}function zt(l,a){const u=P(l,a),E=P(l,a),A=P(l,a);return[u,E,A]}function bn(l,a,u,E,A){if(E==="string"||E==="stringvector"||E==="iccProfile")return Ce(a,u,A);if(E==="chlist")return J(l,a,u,A);if(E==="chromaticities")return xe(l,u);if(E==="compression")return ze(l,u);if(E==="box2i")return rt(l,u);if(E==="envmap")return Ut(l,u);if(E==="tiledesc")return Pt(l,u);if(E==="lineOrder")return et(l,u);if(E==="float")return P(l,u);if(E==="v2f")return Hn(l,u);if(E==="v3f")return zt(l,u);if(E==="int")return me(l,u);if(E==="rational")return ye(l,u);if(E==="timecode")return le(l,u);if(E==="preview")return u.value+=A,"skipped";u.value+=A}function Gn(l,a){const u=Math.log2(l);return a=="ROUND_DOWN"?Math.floor(u):Math.ceil(u)}function kn(l,a,u){let E=0;switch(l.levelMode){case"ONE_LEVEL":E=1;break;case"MIPMAP_LEVELS":E=Gn(Math.max(a,u),l.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return E}function Qt(l,a,u,E){const A=new Array(l);for(let R=0;R<l;R++){const T=1<<R;let B=a/T|0;E=="ROUND_UP"&&B*T<a&&(B+=1);const F=Math.max(B,1);A[R]=(F+u-1)/u|0}return A}function Vn(){const l=this,a=l.offset,u={value:0};for(let E=0;E<l.tileCount;E++){const A=me(l.viewer,a),R=me(l.viewer,a);a.value+=8,l.size=Re(l.viewer,a);const T=A*l.blockWidth,B=R*l.blockHeight;l.columns=T+l.blockWidth>l.width?l.width-T:l.blockWidth,l.lines=B+l.blockHeight>l.height?l.height-B:l.blockHeight;const F=l.columns*l.totalBytes,G=l.size<l.lines*F?l.uncompress(l):_(l);a.value+=l.size;for(let Z=0;Z<l.lines;Z++){const X=Z*l.columns*l.totalBytes;for(let ne=0;ne<l.inputChannels.length;ne++){const de=Wt.channels[ne].name,ae=l.channelByteOffsets[de]*l.columns,ce=l.decodeChannels[de];if(ce===void 0)continue;u.value=X+ae;const ge=(l.height-(1+B+Z))*l.outLineWidth;for(let pe=0;pe<l.columns;pe++){const Ie=ge+(pe+T)*l.outputChannels+ce;l.byteArray[Ie]=l.getter(G,u)}}}}}function fn(){const l=this,a=l.offset,u={value:0};for(let E=0;E<l.height/l.blockHeight;E++){const A=me(l.viewer,a)-Wt.dataWindow.yMin;l.size=Re(l.viewer,a),l.lines=A+l.blockHeight>l.height?l.height-A:l.blockHeight;const R=l.columns*l.totalBytes,B=l.size<l.lines*R?l.uncompress(l):_(l);a.value+=l.size;for(let F=0;F<l.blockHeight;F++){const O=E*l.blockHeight,G=F+l.scanOrder(O);if(G>=l.height)continue;const Z=F*R,X=(l.height-1-G)*l.outLineWidth;for(let ne=0;ne<l.inputChannels.length;ne++){const de=Wt.channels[ne].name,ae=l.channelByteOffsets[de]*l.columns,ce=l.decodeChannels[de];if(ce!==void 0){u.value=Z+ae;for(let ge=0;ge<l.columns;ge++){const pe=X+ge*l.outputChannels+ce;l.byteArray[pe]=l.getter(B,u)}}}}}}function zn(l,a,u){const E={};if(l.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");E.version=l.getUint8(4);const A=l.getUint8(5);E.spec={singleTile:!!(A&2),longName:!!(A&4),deepFormat:!!(A&8),multiPart:!!(A&16)},u.value=8;let R=!0;for(;R;){const T=ue(a,u);if(T==="")R=!1;else{const B=ue(a,u),F=Re(l,u),O=bn(l,a,u,B,F);O===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${B}'.`):E[T]=O}}if((A&-7)!=0)throw console.error("THREE.EXRHeader:",E),new Error("THREE.EXRLoader: Provided file is currently unsupported.");return E}function Wn(l,a,u,E,A,R){const T={size:0,viewer:a,array:u,offset:E,width:l.dataWindow.xMax-l.dataWindow.xMin+1,height:l.dataWindow.yMax-l.dataWindow.yMin+1,inputChannels:l.channels,channelByteOffsets:{},shouldExpand:!1,scanOrder:null,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:vt};switch(l.compression){case"NO_COMPRESSION":T.blockHeight=1,T.uncompress=_;break;case"RLE_COMPRESSION":T.blockHeight=1,T.uncompress=H;break;case"ZIPS_COMPRESSION":T.blockHeight=1,T.uncompress=j;break;case"ZIP_COMPRESSION":T.blockHeight=16,T.uncompress=j;break;case"PIZ_COMPRESSION":T.blockHeight=32,T.uncompress=re;break;case"PXR24_COMPRESSION":T.blockHeight=16,T.uncompress=Y;break;case"DWAA_COMPRESSION":T.blockHeight=32,T.uncompress=Le;break;case"DWAB_COMPRESSION":T.blockHeight=256,T.uncompress=Le;break;default:throw new Error("EXRLoader.parse: "+l.compression+" is unsupported")}const B={};for(const X of l.channels)switch(X.name){case"Y":case"R":case"G":case"B":case"A":B[X.name]=!0,T.type=X.pixelType}let F=!1,O=!1;if(B.R&&B.G&&B.B)T.outputChannels=4;else if(B.Y)T.outputChannels=1;else throw new Error("EXRLoader.parse: file contains unsupported data channels.");switch(T.outputChannels){case 4:R==At?(F=!B.A,T.format=At,T.colorSpace=vt,T.outputChannels=4,T.decodeChannels={R:0,G:1,B:2,A:3}):R==hn?(T.format=hn,T.colorSpace=vt,T.outputChannels=2,T.decodeChannels={R:0,G:1}):R==Ln?(T.format=Ln,T.colorSpace=vt,T.outputChannels=1,T.decodeChannels={R:0}):O=!0;break;case 1:R==At?(F=!0,T.format=At,T.colorSpace=vt,T.outputChannels=4,T.shouldExpand=!0,T.decodeChannels={Y:0}):R==hn?(T.format=hn,T.colorSpace=vt,T.outputChannels=2,T.shouldExpand=!0,T.decodeChannels={Y:0}):R==Ln?(T.format=Ln,T.colorSpace=vt,T.outputChannels=1,T.decodeChannels={Y:0}):O=!0;break;default:O=!0}if(O)throw new Error("EXRLoader.parse: invalid output format for specified file.");if(T.type==1)switch(A){case kt:T.getter=se;break;case Zt:T.getter=Se;break}else if(T.type==2)switch(A){case kt:T.getter=P;break;case Zt:T.getter=fe}else throw new Error("EXRLoader.parse: unsupported pixelType "+T.type+" for "+l.compression+".");T.columns=T.width;const G=T.width*T.height*T.outputChannels;switch(A){case kt:T.byteArray=new Float32Array(G),F&&T.byteArray.fill(1,0,G);break;case Zt:T.byteArray=new Uint16Array(G),F&&T.byteArray.fill(15360,0,G);break;default:console.error("THREE.EXRLoader: unsupported type: ",A);break}let Z=0;for(const X of l.channels)T.decodeChannels[X.name]!==void 0&&(T.channelByteOffsets[X.name]=Z),Z+=X.pixelType*2;if(T.totalBytes=Z,T.outLineWidth=T.width*T.outputChannels,l.lineOrder==="INCREASING_Y"?T.scanOrder=X=>X:T.scanOrder=X=>T.height-1-X,l.spec.singleTile){T.blockHeight=l.tiles.ySize,T.blockWidth=l.tiles.xSize;const X=kn(l.tiles,T.width,T.height),ne=Qt(X,T.width,l.tiles.xSize,l.tiles.roundingMode),de=Qt(X,T.height,l.tiles.ySize,l.tiles.roundingMode);T.tileCount=ne[0]*de[0];for(let ae=0;ae<X;ae++)for(let ce=0;ce<de[ae];ce++)for(let ge=0;ge<ne[ae];ge++)De(a,E);T.decode=Vn.bind(T)}else{T.blockWidth=T.width;const X=Math.ceil(T.height/T.blockHeight);for(let ne=0;ne<X;ne++)De(a,E);T.decode=fn.bind(T)}return T}const Xn={value:0},Kn=new DataView(n),fi=new Uint8Array(n),Wt=zn(Kn,n,Xn),Ft=Wn(Wt,Kn,fi,Xn,this.type,this.outputFormat);if(Ft.decode(),Ft.shouldExpand){const l=Ft.byteArray;if(this.outputFormat==At)for(let a=0;a<l.length;a+=4)l[a+2]=l[a+1]=l[a];else if(this.outputFormat==hn)for(let a=0;a<l.length;a+=2)l[a+1]=l[a]}return{header:Wt,width:Ft.width,height:Ft.height,data:Ft.byteArray,format:Ft.format,colorSpace:Ft.colorSpace,type:this.type}}setDataType(n){return this.type=n,this}setOutputFormat(n){return this.outputFormat=n,this}load(n,t,i,r){function o(s,c){s.colorSpace=c.colorSpace,s.minFilter=Ot,s.magFilter=Ot,s.generateMipmaps=!1,s.flipY=!1,t&&t(s,c)}return super.load(n,o,i,r)}}export{$p as E,Zp as G,jp as N,Kp as O,kr as P,Yp as R,Xp as W,qp as m,$n as u};
