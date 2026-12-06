var Ja=Object.defineProperty;var r=(e,n)=>Ja(e,"name",{value:n,configurable:!0});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */import{Matrix3 as Oe,Vector2 as lt,Color as qe,mergeUniforms as ut,Vector3 as ke,CubeUVReflectionMapping as jt,Mesh as At,BoxGeometry as Fn,ShaderMaterial as Ct,BackSide as mt,cloneUniforms as $i,Euler as On,Matrix4 as Vt,ColorManagement as it,SRGBTransfer as Ke,PlaneGeometry as Bn,FrontSide as kt,getUnlitUniformColorSpace as Zi,IntType as Gn,HalfFloatType as en,UnsignedByteType as bt,FloatType as Pt,RGBAFormat as Et,Plane as Qi,EquirectangularReflectionMapping as pn,EquirectangularRefractionMapping as hn,WebGLCubeRenderTarget as Ji,CubeReflectionMapping as Wt,CubeRefractionMapping as wt,OrthographicCamera as ji,PerspectiveCamera as tn,NoToneMapping as Rt,MeshBasicMaterial as er,NoBlending as Lt,WebGLRenderTarget as It,BufferGeometry as Hn,BufferAttribute as nn,LinearSRGBColorSpace as rn,LinearFilter as yt,warnOnce as Vn,Uint32BufferAttribute as tr,Uint16BufferAttribute as nr,arrayNeedsUint32 as ja,Vector4 as ft,DataArrayTexture as kn,CubeTexture as ir,Data3DTexture as rr,LessEqualCompare as Wn,DepthTexture as zn,Texture as ar,GLSL3 as Xn,PCFShadowMap as Kn,PCFSoftShadowMap as or,VSMShadowMap as Mt,CustomToneMapping as sr,NeutralToneMapping as cr,AgXToneMapping as lr,ACESFilmicToneMapping as fr,CineonToneMapping as dr,ReinhardToneMapping as ur,LinearToneMapping as pr,LinearTransfer as Yn,AddOperation as hr,MixOperation as mr,MultiplyOperation as _r,UniformsUtils as vr,DoubleSide as Tt,NormalBlending as an,TangentSpaceNormalMap as gr,ObjectSpaceNormalMap as Sr,Layers as Er,Frustum as qn,MeshDepthMaterial as Mr,RGBADepthPacking as Tr,MeshDistanceMaterial as xr,NearestFilter as zt,LessEqualDepth as on,ReverseSubtractEquation as Ar,SubtractEquation as Rr,AddEquation as Xt,OneMinusConstantAlphaFactor as Cr,ConstantAlphaFactor as br,OneMinusConstantColorFactor as Pr,ConstantColorFactor as Lr,OneMinusDstAlphaFactor as Ur,OneMinusDstColorFactor as Dr,OneMinusSrcAlphaFactor as wr,OneMinusSrcColorFactor as Ir,DstAlphaFactor as yr,DstColorFactor as Nr,SrcAlphaSaturateFactor as Fr,SrcAlphaFactor as Or,SrcColorFactor as Br,OneFactor as Gr,ZeroFactor as Hr,NotEqualDepth as mn,GreaterDepth as _n,GreaterEqualDepth as vn,EqualDepth as gn,LessDepth as Sn,AlwaysDepth as En,NeverDepth as Mn,CullFaceNone as Vr,CullFaceBack as $n,CullFaceFront as kr,CustomBlending as Wr,MultiplyBlending as Zn,SubtractiveBlending as Qn,AdditiveBlending as Jn,MinEquation as zr,MaxEquation as Xr,MirroredRepeatWrapping as Kr,ClampToEdgeWrapping as Yr,RepeatWrapping as qr,LinearMipmapLinearFilter as Kt,LinearMipmapNearestFilter as Tn,NearestMipmapLinearFilter as sn,NearestMipmapNearestFilter as $r,NotEqualCompare as Zr,GreaterCompare as Qr,GreaterEqualCompare as Jr,EqualCompare as jr,LessCompare as ea,AlwaysCompare as ta,NeverCompare as na,NoColorSpace as Nt,DepthStencilFormat as cn,getByteLength as ia,DepthFormat as xn,UnsignedIntType as Yt,UnsignedInt248Type as qt,UnsignedShortType as ln,createElementNS as eo,UnsignedShort4444Type as jn,UnsignedShort5551Type as ei,UnsignedInt5999Type as ra,UnsignedInt101111Type as aa,ByteType as oa,ShortType as sa,AlphaFormat as ca,RGBFormat as la,RedFormat as fa,RedIntegerFormat as ti,RGFormat as da,RGIntegerFormat as ni,RGBAIntegerFormat as ii,RGB_S3TC_DXT1_Format as An,RGBA_S3TC_DXT1_Format as Rn,RGBA_S3TC_DXT3_Format as Cn,RGBA_S3TC_DXT5_Format as bn,RGB_PVRTC_4BPPV1_Format as ri,RGB_PVRTC_2BPPV1_Format as ai,RGBA_PVRTC_4BPPV1_Format as oi,RGBA_PVRTC_2BPPV1_Format as si,RGB_ETC1_Format as ci,RGB_ETC2_Format as li,RGBA_ETC2_EAC_Format as fi,RGBA_ASTC_4x4_Format as di,RGBA_ASTC_5x4_Format as ui,RGBA_ASTC_5x5_Format as pi,RGBA_ASTC_6x5_Format as hi,RGBA_ASTC_6x6_Format as mi,RGBA_ASTC_8x5_Format as _i,RGBA_ASTC_8x6_Format as vi,RGBA_ASTC_8x8_Format as gi,RGBA_ASTC_10x5_Format as Si,RGBA_ASTC_10x6_Format as Ei,RGBA_ASTC_10x8_Format as Mi,RGBA_ASTC_10x10_Format as Ti,RGBA_ASTC_12x10_Format as xi,RGBA_ASTC_12x12_Format as Ai,RGBA_BPTC_Format as Ri,RGB_BPTC_SIGNED_Format as Ci,RGB_BPTC_UNSIGNED_Format as bi,RED_RGTC1_Format as Pi,SIGNED_RED_RGTC1_Format as Li,RED_GREEN_RGTC2_Format as Ui,SIGNED_RED_GREEN_RGTC2_Format as Di,ExternalTexture as wi,EventDispatcher as ua,ArrayCamera as pa,WebXRController as Pn,RAD2DEG as to,createCanvasElement as ha,SRGBColorSpace as ma,REVISION as _a,WebGLCoordinateSystem as Ii,probeAsync as no}from"./three.core.js";export{AdditiveAnimationBlendMode,AlwaysStencilFunc,AmbientLight,AnimationAction,AnimationClip,AnimationLoader,AnimationMixer,AnimationObjectGroup,AnimationUtils,ArcCurve,ArrowHelper,AttachedBindMode,Audio,AudioAnalyser,AudioContext,AudioListener,AudioLoader,AxesHelper,BasicDepthPacking,BasicShadowMap,BatchedMesh,Bone,BooleanKeyframeTrack,Box2,Box3,Box3Helper,BoxHelper,BufferGeometryLoader,Cache,Camera,CameraHelper,CanvasTexture,CapsuleGeometry,CatmullRomCurve3,CircleGeometry,Clock,ColorKeyframeTrack,CompressedArrayTexture,CompressedCubeTexture,CompressedTexture,CompressedTextureLoader,ConeGeometry,Controls,CubeCamera,CubeTextureLoader,CubicBezierCurve,CubicBezierCurve3,CubicInterpolant,CullFaceFrontBack,Curve,CurvePath,CylinderGeometry,Cylindrical,DataTexture,DataTextureLoader,DataUtils,DecrementStencilOp,DecrementWrapStencilOp,DefaultLoadingManager,DetachedBindMode,DirectionalLight,DirectionalLightHelper,DiscreteInterpolant,DodecahedronGeometry,DynamicCopyUsage,DynamicDrawUsage,DynamicReadUsage,EdgesGeometry,EllipseCurve,EqualStencilFunc,ExtrudeGeometry,FileLoader,Float16BufferAttribute,Float32BufferAttribute,Fog,FogExp2,FramebufferTexture,FrustumArray,GLBufferAttribute,GLSL1,GreaterEqualStencilFunc,GreaterStencilFunc,GridHelper,Group,HemisphereLight,HemisphereLightHelper,IcosahedronGeometry,ImageBitmapLoader,ImageLoader,ImageUtils,IncrementStencilOp,IncrementWrapStencilOp,InstancedBufferAttribute,InstancedBufferGeometry,InstancedInterleavedBuffer,InstancedMesh,Int16BufferAttribute,Int32BufferAttribute,Int8BufferAttribute,InterleavedBuffer,InterleavedBufferAttribute,Interpolant,InterpolateDiscrete,InterpolateLinear,InterpolateSmooth,InterpolationSamplingMode,InterpolationSamplingType,InvertStencilOp,KeepStencilOp,KeyframeTrack,LOD,LatheGeometry,LessEqualStencilFunc,LessStencilFunc,Light,LightProbe,Line,Line3,LineBasicMaterial,LineCurve,LineCurve3,LineDashedMaterial,LineLoop,LineSegments,LinearInterpolant,LinearMipMapLinearFilter,LinearMipMapNearestFilter,Loader,LoaderUtils,LoadingManager,LoopOnce,LoopPingPong,LoopRepeat,MOUSE,Material,MaterialLoader,MathUtils,Matrix2,MeshLambertMaterial,MeshMatcapMaterial,MeshNormalMaterial,MeshPhongMaterial,MeshPhysicalMaterial,MeshStandardMaterial,MeshToonMaterial,NearestMipMapLinearFilter,NearestMipMapNearestFilter,NeverStencilFunc,NormalAnimationBlendMode,NotEqualStencilFunc,NumberKeyframeTrack,Object3D,ObjectLoader,OctahedronGeometry,Path,PlaneHelper,PointLight,PointLightHelper,Points,PointsMaterial,PolarGridHelper,PolyhedronGeometry,PositionalAudio,PropertyBinding,PropertyMixer,QuadraticBezierCurve,QuadraticBezierCurve3,Quaternion,QuaternionKeyframeTrack,QuaternionLinearInterpolant,RGBDepthPacking,RGBIntegerFormat,RGDepthPacking,RawShaderMaterial,Ray,Raycaster,RectAreaLight,RenderTarget,RenderTarget3D,ReplaceStencilOp,RingGeometry,Scene,ShadowMaterial,Shape,ShapeGeometry,ShapePath,ShapeUtils,Skeleton,SkeletonHelper,SkinnedMesh,Source,Sphere,SphereGeometry,Spherical,SphericalHarmonics3,SplineCurve,SpotLight,SpotLightHelper,Sprite,SpriteMaterial,StaticCopyUsage,StaticDrawUsage,StaticReadUsage,StereoCamera,StreamCopyUsage,StreamDrawUsage,StreamReadUsage,StringKeyframeTrack,TOUCH,TetrahedronGeometry,TextureLoader,TextureUtils,Timer,TimestampQuery,TorusGeometry,TorusKnotGeometry,Triangle,TriangleFanDrawMode,TriangleStripDrawMode,TrianglesDrawMode,TubeGeometry,UVMapping,Uint8BufferAttribute,Uint8ClampedBufferAttribute,Uniform,UniformsGroup,VectorKeyframeTrack,VideoFrameTexture,VideoTexture,WebGL3DRenderTarget,WebGLArrayRenderTarget,WebGPUCoordinateSystem,WireframeGeometry,WrapAroundEnding,ZeroCurvatureEnding,ZeroSlopeEnding,ZeroStencilOp}from"./three.core.js";function va(){let e=null,n=!1,t=null,i=null;function l(s,m){t(s,m),i=e.requestAnimationFrame(l)}return r(l,"onAnimationFrame"),{start:r(function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(l),n=!0)},"start"),stop:r(function(){e.cancelAnimationFrame(i),n=!1},"stop"),setAnimationLoop:r(function(s){t=s},"setAnimationLoop"),setContext:r(function(s){e=s},"setContext")}}r(va,"WebGLAnimation");function io(e){const n=new WeakMap;function t(d,L){const T=d.array,D=d.usage,S=T.byteLength,E=e.createBuffer();e.bindBuffer(L,E),e.bufferData(L,T,D),d.onUploadCallback();let A;if(T instanceof Float32Array)A=e.FLOAT;else if(typeof Float16Array<"u"&&T instanceof Float16Array)A=e.HALF_FLOAT;else if(T instanceof Uint16Array)d.isFloat16BufferAttribute?A=e.HALF_FLOAT:A=e.UNSIGNED_SHORT;else if(T instanceof Int16Array)A=e.SHORT;else if(T instanceof Uint32Array)A=e.UNSIGNED_INT;else if(T instanceof Int32Array)A=e.INT;else if(T instanceof Int8Array)A=e.BYTE;else if(T instanceof Uint8Array)A=e.UNSIGNED_BYTE;else if(T instanceof Uint8ClampedArray)A=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+T);return{buffer:E,type:A,bytesPerElement:T.BYTES_PER_ELEMENT,version:d.version,size:S}}r(t,"createBuffer");function i(d,L,T){const D=L.array,S=L.updateRanges;if(e.bindBuffer(T,d),S.length===0)e.bufferSubData(T,0,D);else{S.sort((A,B)=>A.start-B.start);let E=0;for(let A=1;A<S.length;A++){const B=S[E],w=S[A];w.start<=B.start+B.count+1?B.count=Math.max(B.count,w.start+w.count-B.start):(++E,S[E]=w)}S.length=E+1;for(let A=0,B=S.length;A<B;A++){const w=S[A];e.bufferSubData(T,w.start*D.BYTES_PER_ELEMENT,D,w.start,w.count)}L.clearUpdateRanges()}L.onUploadCallback()}r(i,"updateBuffer");function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}r(l,"get");function s(d){d.isInterleavedBufferAttribute&&(d=d.data);const L=n.get(d);L&&(e.deleteBuffer(L.buffer),n.delete(d))}r(s,"remove");function m(d,L){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const D=n.get(d);(!D||D.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const T=n.get(d);if(T===void 0)n.set(d,t(d,L));else if(T.version<d.version){if(T.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(T.buffer,d,L),T.version=d.version}}return r(m,"update"),{get:l,remove:s,update:m}}r(io,"WebGLAttributes");var ro=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ao=`#ifdef USE_ALPHAHASH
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
#endif`,oo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,so=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,co=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fo=`#ifdef USE_AOMAP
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
#endif`,uo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,po=`#ifdef USE_BATCHING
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
#endif`,ho=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_o=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,go=`#ifdef USE_IRIDESCENCE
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
#endif`,So=`#ifdef USE_BUMPMAP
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
#endif`,Eo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,To=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ao=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ro=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Co=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bo=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Po=`#define PI 3.141592653589793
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
} // validated`,Lo=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uo=`vec3 transformedNormal = objectNormal;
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
#endif`,Do=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wo=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Io=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,No="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fo=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Oo=`#ifdef USE_ENVMAP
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
#endif`,Bo=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Go=`#ifdef USE_ENVMAP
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
#endif`,Ho=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vo=`#ifdef USE_ENVMAP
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
#endif`,ko=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wo=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zo=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xo=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ko=`#ifdef USE_GRADIENTMAP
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
}`,Yo=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qo=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$o=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zo=`uniform bool receiveShadow;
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
#endif`,Qo=`#ifdef USE_ENVMAP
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
#endif`,Jo=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,es=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ts=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ns=`PhysicalMaterial material;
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
#endif`,is=`struct PhysicalMaterial {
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
}`,rs=`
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
#endif`,as=`#if defined( RE_IndirectDiffuse )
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
#endif`,os=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ss=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ls=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ds=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,us=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ps=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hs=`#if defined( USE_POINTS_UV )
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
#endif`,ms=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_s=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vs=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gs=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ss=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Es=`#ifdef USE_MORPHTARGETS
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
#endif`,Ms=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ts=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xs=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,As=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rs=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cs=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bs=`#ifdef USE_NORMALMAP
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
#endif`,Ps=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ls=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Us=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ds=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ws=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Is=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ys=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ns=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fs=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Os=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bs=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gs=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hs=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vs=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ks=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ws=`float getShadowMask() {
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
}`,zs=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xs=`#ifdef USE_SKINNING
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
#endif`,Ks=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ys=`#ifdef USE_SKINNING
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
#endif`,qs=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$s=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zs=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qs=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Js=`#ifdef USE_TRANSMISSION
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
#endif`,js=`#ifdef USE_TRANSMISSION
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
#endif`,ec=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ic=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ac=`uniform sampler2D t2D;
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
}`,oc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fc=`#include <common>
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
}`,dc=`#if DEPTH_PACKING == 3200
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
}`,uc=`#define DISTANCE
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
}`,pc=`#define DISTANCE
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
}`,hc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_c=`uniform float scale;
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
}`,vc=`uniform vec3 diffuse;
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
}`,gc=`#include <common>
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
}`,Sc=`uniform vec3 diffuse;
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
}`,Ec=`#define LAMBERT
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
}`,Mc=`#define LAMBERT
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
}`,Tc=`#define MATCAP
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
}`,xc=`#define MATCAP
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
}`,Ac=`#define NORMAL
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
}`,Rc=`#define NORMAL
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
}`,Cc=`#define PHONG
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
}`,bc=`#define PHONG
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
}`,Pc=`#define STANDARD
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
}`,Lc=`#define STANDARD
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
}`,Uc=`#define TOON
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
}`,Dc=`#define TOON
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
}`,wc=`uniform float size;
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
}`,Ic=`uniform vec3 diffuse;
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
}`,yc=`#include <common>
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
}`,Nc=`uniform vec3 color;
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
}`,Fc=`uniform float rotation;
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
}`,Oc=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:ro,alphahash_pars_fragment:ao,alphamap_fragment:oo,alphamap_pars_fragment:so,alphatest_fragment:co,alphatest_pars_fragment:lo,aomap_fragment:fo,aomap_pars_fragment:uo,batching_pars_vertex:po,batching_vertex:ho,begin_vertex:mo,beginnormal_vertex:_o,bsdfs:vo,iridescence_fragment:go,bumpmap_pars_fragment:So,clipping_planes_fragment:Eo,clipping_planes_pars_fragment:Mo,clipping_planes_pars_vertex:To,clipping_planes_vertex:xo,color_fragment:Ao,color_pars_fragment:Ro,color_pars_vertex:Co,color_vertex:bo,common:Po,cube_uv_reflection_fragment:Lo,defaultnormal_vertex:Uo,displacementmap_pars_vertex:Do,displacementmap_vertex:wo,emissivemap_fragment:Io,emissivemap_pars_fragment:yo,colorspace_fragment:No,colorspace_pars_fragment:Fo,envmap_fragment:Oo,envmap_common_pars_fragment:Bo,envmap_pars_fragment:Go,envmap_pars_vertex:Ho,envmap_physical_pars_fragment:Qo,envmap_vertex:Vo,fog_vertex:ko,fog_pars_vertex:Wo,fog_fragment:zo,fog_pars_fragment:Xo,gradientmap_pars_fragment:Ko,lightmap_pars_fragment:Yo,lights_lambert_fragment:qo,lights_lambert_pars_fragment:$o,lights_pars_begin:Zo,lights_toon_fragment:Jo,lights_toon_pars_fragment:jo,lights_phong_fragment:es,lights_phong_pars_fragment:ts,lights_physical_fragment:ns,lights_physical_pars_fragment:is,lights_fragment_begin:rs,lights_fragment_maps:as,lights_fragment_end:os,logdepthbuf_fragment:ss,logdepthbuf_pars_fragment:cs,logdepthbuf_pars_vertex:ls,logdepthbuf_vertex:fs,map_fragment:ds,map_pars_fragment:us,map_particle_fragment:ps,map_particle_pars_fragment:hs,metalnessmap_fragment:ms,metalnessmap_pars_fragment:_s,morphinstance_vertex:vs,morphcolor_vertex:gs,morphnormal_vertex:Ss,morphtarget_pars_vertex:Es,morphtarget_vertex:Ms,normal_fragment_begin:Ts,normal_fragment_maps:xs,normal_pars_fragment:As,normal_pars_vertex:Rs,normal_vertex:Cs,normalmap_pars_fragment:bs,clearcoat_normal_fragment_begin:Ps,clearcoat_normal_fragment_maps:Ls,clearcoat_pars_fragment:Us,iridescence_pars_fragment:Ds,opaque_fragment:ws,packing:Is,premultiplied_alpha_fragment:ys,project_vertex:Ns,dithering_fragment:Fs,dithering_pars_fragment:Os,roughnessmap_fragment:Bs,roughnessmap_pars_fragment:Gs,shadowmap_pars_fragment:Hs,shadowmap_pars_vertex:Vs,shadowmap_vertex:ks,shadowmask_pars_fragment:Ws,skinbase_vertex:zs,skinning_pars_vertex:Xs,skinning_vertex:Ks,skinnormal_vertex:Ys,specularmap_fragment:qs,specularmap_pars_fragment:$s,tonemapping_fragment:Zs,tonemapping_pars_fragment:Qs,transmission_fragment:Js,transmission_pars_fragment:js,uv_pars_fragment:ec,uv_pars_vertex:tc,uv_vertex:nc,worldpos_vertex:ic,background_vert:rc,background_frag:ac,backgroundCube_vert:oc,backgroundCube_frag:sc,cube_vert:cc,cube_frag:lc,depth_vert:fc,depth_frag:dc,distanceRGBA_vert:uc,distanceRGBA_frag:pc,equirect_vert:hc,equirect_frag:mc,linedashed_vert:_c,linedashed_frag:vc,meshbasic_vert:gc,meshbasic_frag:Sc,meshlambert_vert:Ec,meshlambert_frag:Mc,meshmatcap_vert:Tc,meshmatcap_frag:xc,meshnormal_vert:Ac,meshnormal_frag:Rc,meshphong_vert:Cc,meshphong_frag:bc,meshphysical_vert:Pc,meshphysical_frag:Lc,meshtoon_vert:Uc,meshtoon_frag:Dc,points_vert:wc,points_frag:Ic,shadow_vert:yc,shadow_frag:Nc,sprite_vert:Fc,sprite_frag:Oc},re={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},gt={basic:{uniforms:ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new qe(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:ut([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:ut([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new qe(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:ut([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:ut([re.points,re.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:ut([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:ut([re.common,re.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:ut([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:ut([re.sprite,re.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:ut([re.common,re.displacementmap,{referencePosition:{value:new ke},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:ut([re.lights,re.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};gt.physical={uniforms:ut([gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const Ln={r:0,b:0,g:0},Ft=new On,Bc=new Vt;function Gc(e,n,t,i,l,s,m){const d=new qe(0);let L=s===!0?0:1,T,D,S=null,E=0,A=null;function B(R){let v=R.isScene===!0?R.background:null;return v&&v.isTexture&&(v=(R.backgroundBlurriness>0?t:n).get(v)),v}r(B,"getBackground");function w(R){let v=!1;const F=B(R);F===null?a(d,L):F&&F.isColor&&(a(F,1),v=!0);const b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,m):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,m),(e.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}r(w,"render");function f(R,v){const F=B(v);F&&(F.isCubeTexture||F.mapping===jt)?(D===void 0&&(D=new At(new Fn(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:$i(gt.backgroundCube.uniforms),vertexShader:gt.backgroundCube.vertexShader,fragmentShader:gt.backgroundCube.fragmentShader,side:mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),D.geometry.deleteAttribute("normal"),D.geometry.deleteAttribute("uv"),D.onBeforeRender=function(b,N,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(D.material,"envMap",{get:r(function(){return this.uniforms.envMap.value},"get")}),l.update(D)),Ft.copy(v.backgroundRotation),Ft.x*=-1,Ft.y*=-1,Ft.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Ft.y*=-1,Ft.z*=-1),D.material.uniforms.envMap.value=F,D.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,D.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,D.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,D.material.uniforms.backgroundRotation.value.setFromMatrix4(Bc.makeRotationFromEuler(Ft)),D.material.toneMapped=it.getTransfer(F.colorSpace)!==Ke,(S!==F||E!==F.version||A!==e.toneMapping)&&(D.material.needsUpdate=!0,S=F,E=F.version,A=e.toneMapping),D.layers.enableAll(),R.unshift(D,D.geometry,D.material,0,0,null)):F&&F.isTexture&&(T===void 0&&(T=new At(new Bn(2,2),new Ct({name:"BackgroundMaterial",uniforms:$i(gt.background.uniforms),vertexShader:gt.background.vertexShader,fragmentShader:gt.background.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),T.geometry.deleteAttribute("normal"),Object.defineProperty(T.material,"map",{get:r(function(){return this.uniforms.t2D.value},"get")}),l.update(T)),T.material.uniforms.t2D.value=F,T.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,T.material.toneMapped=it.getTransfer(F.colorSpace)!==Ke,F.matrixAutoUpdate===!0&&F.updateMatrix(),T.material.uniforms.uvTransform.value.copy(F.matrix),(S!==F||E!==F.version||A!==e.toneMapping)&&(T.material.needsUpdate=!0,S=F,E=F.version,A=e.toneMapping),T.layers.enableAll(),R.unshift(T,T.geometry,T.material,0,0,null))}r(f,"addToRenderList");function a(R,v){R.getRGB(Ln,Zi(e)),i.buffers.color.setClear(Ln.r,Ln.g,Ln.b,v,m)}r(a,"setClear");function U(){D!==void 0&&(D.geometry.dispose(),D.material.dispose(),D=void 0),T!==void 0&&(T.geometry.dispose(),T.material.dispose(),T=void 0)}return r(U,"dispose"),{getClearColor:r(function(){return d},"getClearColor"),setClearColor:r(function(R,v=1){d.set(R),L=v,a(d,L)},"setClearColor"),getClearAlpha:r(function(){return L},"getClearAlpha"),setClearAlpha:r(function(R){L=R,a(d,L)},"setClearAlpha"),render:w,addToRenderList:f,dispose:U}}r(Gc,"WebGLBackground");function Hc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},l=E(null);let s=l,m=!1;function d(u,C,G,K,Y){let Z=!1;const X=S(K,G,C);s!==X&&(s=X,T(s.object)),Z=A(u,K,G,Y),Z&&B(u,K,G,Y),Y!==null&&n.update(Y,e.ELEMENT_ARRAY_BUFFER),(Z||m)&&(m=!1,v(u,C,G,K),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Y).buffer))}r(d,"setup");function L(){return e.createVertexArray()}r(L,"createVertexArrayObject");function T(u){return e.bindVertexArray(u)}r(T,"bindVertexArrayObject");function D(u){return e.deleteVertexArray(u)}r(D,"deleteVertexArrayObject");function S(u,C,G){const K=G.wireframe===!0;let Y=i[u.id];Y===void 0&&(Y={},i[u.id]=Y);let Z=Y[C.id];Z===void 0&&(Z={},Y[C.id]=Z);let X=Z[K];return X===void 0&&(X=E(L()),Z[K]=X),X}r(S,"getBindingState");function E(u){const C=[],G=[],K=[];for(let Y=0;Y<t;Y++)C[Y]=0,G[Y]=0,K[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:G,attributeDivisors:K,object:u,attributes:{},index:null}}r(E,"createBindingState");function A(u,C,G,K){const Y=s.attributes,Z=C.attributes;let X=0;const ie=G.getAttributes();for(const V in ie)if(ie[V].location>=0){const xe=Y[V];let Ie=Z[V];if(Ie===void 0&&(V==="instanceMatrix"&&u.instanceMatrix&&(Ie=u.instanceMatrix),V==="instanceColor"&&u.instanceColor&&(Ie=u.instanceColor)),xe===void 0||xe.attribute!==Ie||Ie&&xe.data!==Ie.data)return!0;X++}return s.attributesNum!==X||s.index!==K}r(A,"needsUpdate");function B(u,C,G,K){const Y={},Z=C.attributes;let X=0;const ie=G.getAttributes();for(const V in ie)if(ie[V].location>=0){let xe=Z[V];xe===void 0&&(V==="instanceMatrix"&&u.instanceMatrix&&(xe=u.instanceMatrix),V==="instanceColor"&&u.instanceColor&&(xe=u.instanceColor));const Ie={};Ie.attribute=xe,xe&&xe.data&&(Ie.data=xe.data),Y[V]=Ie,X++}s.attributes=Y,s.attributesNum=X,s.index=K}r(B,"saveCache");function w(){const u=s.newAttributes;for(let C=0,G=u.length;C<G;C++)u[C]=0}r(w,"initAttributes");function f(u){a(u,0)}r(f,"enableAttribute");function a(u,C){const G=s.newAttributes,K=s.enabledAttributes,Y=s.attributeDivisors;G[u]=1,K[u]===0&&(e.enableVertexAttribArray(u),K[u]=1),Y[u]!==C&&(e.vertexAttribDivisor(u,C),Y[u]=C)}r(a,"enableAttributeAndDivisor");function U(){const u=s.newAttributes,C=s.enabledAttributes;for(let G=0,K=C.length;G<K;G++)C[G]!==u[G]&&(e.disableVertexAttribArray(G),C[G]=0)}r(U,"disableUnusedAttributes");function R(u,C,G,K,Y,Z,X){X===!0?e.vertexAttribIPointer(u,C,G,Y,Z):e.vertexAttribPointer(u,C,G,K,Y,Z)}r(R,"vertexAttribPointer");function v(u,C,G,K){w();const Y=K.attributes,Z=G.getAttributes(),X=C.defaultAttributeValues;for(const ie in Z){const V=Z[ie];if(V.location>=0){let ge=Y[ie];if(ge===void 0&&(ie==="instanceMatrix"&&u.instanceMatrix&&(ge=u.instanceMatrix),ie==="instanceColor"&&u.instanceColor&&(ge=u.instanceColor)),ge!==void 0){const xe=ge.normalized,Ie=ge.itemSize,Ge=n.get(ge);if(Ge===void 0)continue;const tt=Ge.buffer,je=Ge.type,We=Ge.bytesPerElement,k=je===e.INT||je===e.UNSIGNED_INT||ge.gpuType===Gn;if(ge.isInterleavedBufferAttribute){const $=ge.data,fe=$.stride,Pe=ge.offset;if($.isInstancedInterleavedBuffer){for(let Ee=0;Ee<V.locationSize;Ee++)a(V.location+Ee,$.meshPerAttribute);u.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ee=0;Ee<V.locationSize;Ee++)f(V.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let Ee=0;Ee<V.locationSize;Ee++)R(V.location+Ee,Ie/V.locationSize,je,xe,fe*We,(Pe+Ie/V.locationSize*Ee)*We,k)}else{if(ge.isInstancedBufferAttribute){for(let $=0;$<V.locationSize;$++)a(V.location+$,ge.meshPerAttribute);u.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let $=0;$<V.locationSize;$++)f(V.location+$);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let $=0;$<V.locationSize;$++)R(V.location+$,Ie/V.locationSize,je,xe,Ie*We,Ie/V.locationSize*$*We,k)}}else if(X!==void 0){const xe=X[ie];if(xe!==void 0)switch(xe.length){case 2:e.vertexAttrib2fv(V.location,xe);break;case 3:e.vertexAttrib3fv(V.location,xe);break;case 4:e.vertexAttrib4fv(V.location,xe);break;default:e.vertexAttrib1fv(V.location,xe)}}}}U()}r(v,"setupVertexAttributes");function F(){z();for(const u in i){const C=i[u];for(const G in C){const K=C[G];for(const Y in K)D(K[Y].object),delete K[Y];delete C[G]}delete i[u]}}r(F,"dispose");function b(u){if(i[u.id]===void 0)return;const C=i[u.id];for(const G in C){const K=C[G];for(const Y in K)D(K[Y].object),delete K[Y];delete C[G]}delete i[u.id]}r(b,"releaseStatesOfGeometry");function N(u){for(const C in i){const G=i[C];if(G[u.id]===void 0)continue;const K=G[u.id];for(const Y in K)D(K[Y].object),delete K[Y];delete G[u.id]}}r(N,"releaseStatesOfProgram");function z(){h(),m=!0,s!==l&&(s=l,T(s.object))}r(z,"reset");function h(){l.geometry=null,l.program=null,l.wireframe=!1}return r(h,"resetDefaultState"),{setup:d,reset:z,resetDefaultState:h,dispose:F,releaseStatesOfGeometry:b,releaseStatesOfProgram:N,initAttributes:w,enableAttribute:f,disableUnusedAttributes:U}}r(Hc,"WebGLBindingStates");function Vc(e,n,t){let i;function l(T){i=T}r(l,"setMode");function s(T,D){e.drawArrays(i,T,D),t.update(D,i,1)}r(s,"render");function m(T,D,S){S!==0&&(e.drawArraysInstanced(i,T,D,S),t.update(D,i,S))}r(m,"renderInstances");function d(T,D,S){if(S===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,T,0,D,0,S);let A=0;for(let B=0;B<S;B++)A+=D[B];t.update(A,i,1)}r(d,"renderMultiDraw");function L(T,D,S,E){if(S===0)return;const A=n.get("WEBGL_multi_draw");if(A===null)for(let B=0;B<T.length;B++)m(T[B],D[B],E[B]);else{A.multiDrawArraysInstancedWEBGL(i,T,0,D,0,E,0,S);let B=0;for(let w=0;w<S;w++)B+=D[w]*E[w];t.update(B,i,1)}}r(L,"renderMultiDrawInstances"),this.setMode=l,this.render=s,this.renderInstances=m,this.renderMultiDraw=d,this.renderMultiDrawInstances=L}r(Vc,"WebGLBufferRenderer");function kc(e,n,t,i){let l;function s(){if(l!==void 0)return l;if(n.has("EXT_texture_filter_anisotropic")===!0){const N=n.get("EXT_texture_filter_anisotropic");l=e.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}r(s,"getMaxAnisotropy");function m(N){return!(N!==Et&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}r(m,"textureFormatReadable");function d(N){const z=N===en&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(N!==bt&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Pt&&!z)}r(d,"textureTypeReadable");function L(N){if(N==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}r(L,"getMaxPrecision");let T=t.precision!==void 0?t.precision:"highp";const D=L(T);D!==T&&(console.warn("THREE.WebGLRenderer:",T,"not supported, using",D,"instead."),T=D);const S=t.logarithmicDepthBuffer===!0,E=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),A=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),B=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),a=e.getParameter(e.MAX_VERTEX_ATTRIBS),U=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),R=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),F=B>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:L,textureFormatReadable:m,textureTypeReadable:d,precision:T,logarithmicDepthBuffer:S,reversedDepthBuffer:E,maxTextures:A,maxVertexTextures:B,maxTextureSize:w,maxCubemapSize:f,maxAttributes:a,maxVertexUniforms:U,maxVaryings:R,maxFragmentUniforms:v,vertexTextures:F,maxSamples:b}}r(kc,"WebGLCapabilities");function Wc(e){const n=this;let t=null,i=0,l=!1,s=!1;const m=new Qi,d=new Oe,L={value:null,needsUpdate:!1};this.uniform=L,this.numPlanes=0,this.numIntersection=0,this.init=function(S,E){const A=S.length!==0||E||i!==0||l;return l=E,i=S.length,A},this.beginShadows=function(){s=!0,D(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(S,E){t=D(S,E,0)},this.setState=function(S,E,A){const B=S.clippingPlanes,w=S.clipIntersection,f=S.clipShadows,a=e.get(S);if(!l||B===null||B.length===0||s&&!f)s?D(null):T();else{const U=s?0:i,R=U*4;let v=a.clippingState||null;L.value=v,v=D(B,E,R,A);for(let F=0;F!==R;++F)v[F]=t[F];a.clippingState=v,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=U}};function T(){L.value!==t&&(L.value=t,L.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}r(T,"resetGlobalState");function D(S,E,A,B){const w=S!==null?S.length:0;let f=null;if(w!==0){if(f=L.value,B!==!0||f===null){const a=A+w*4,U=E.matrixWorldInverse;d.getNormalMatrix(U),(f===null||f.length<a)&&(f=new Float32Array(a));for(let R=0,v=A;R!==w;++R,v+=4)m.copy(S[R]).applyMatrix4(U,d),m.normal.toArray(f,v),f[v+3]=m.constant}L.value=f,L.needsUpdate=!0}return n.numPlanes=w,n.numIntersection=0,f}r(D,"projectPlanes")}r(Wc,"WebGLClipping");function zc(e){let n=new WeakMap;function t(m,d){return d===pn?m.mapping=Wt:d===hn&&(m.mapping=wt),m}r(t,"mapTextureMapping");function i(m){if(m&&m.isTexture){const d=m.mapping;if(d===pn||d===hn)if(n.has(m)){const L=n.get(m).texture;return t(L,m.mapping)}else{const L=m.image;if(L&&L.height>0){const T=new Ji(L.height);return T.fromEquirectangularTexture(e,m),n.set(m,T),m.addEventListener("dispose",l),t(T.texture,m.mapping)}else return null}}return m}r(i,"get");function l(m){const d=m.target;d.removeEventListener("dispose",l);const L=n.get(d);L!==void 0&&(n.delete(d),L.dispose())}r(l,"onTextureDispose");function s(){n=new WeakMap}return r(s,"dispose"),{get:i,dispose:s}}r(zc,"WebGLCubeMaps");const $t=4,ga=[.125,.215,.35,.446,.526,.582],Ot=20,yi=new ji,Sa=new qe;let Ni=null,Fi=0,Oi=0,Bi=!1;const Bt=(1+Math.sqrt(5))/2,Zt=1/Bt,Ea=[new ke(-Bt,Zt,0),new ke(Bt,Zt,0),new ke(-Zt,0,Bt),new ke(Zt,0,Bt),new ke(0,Bt,-Zt),new ke(0,Bt,Zt),new ke(-1,1,-1),new ke(1,1,-1),new ke(-1,1,1),new ke(1,1,1)],Xc=new ke;class Gi{static{r(this,"PMREMGenerator")}constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,l=100,s={}){const{size:m=256,position:d=Xc}=s;Ni=this._renderer.getRenderTarget(),Fi=this._renderer.getActiveCubeFace(),Oi=this._renderer.getActiveMipmapLevel(),Bi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(m);const L=this._allocateTargets();return L.depthBuffer=!0,this._sceneToCubeUV(n,i,l,L,d),t>0&&this._blur(L,0,0,t),this._applyPMREM(L),this._cleanup(L),L}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ta(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Ni,Fi,Oi),this._renderer.xr.enabled=Bi,n.scissorTest=!1,Un(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Wt||n.mapping===wt?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Ni=this._renderer.getRenderTarget(),Fi=this._renderer.getActiveCubeFace(),Oi=this._renderer.getActiveMipmapLevel(),Bi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yt,minFilter:yt,generateMipmaps:!1,type:en,format:Et,colorSpace:rn,depthBuffer:!1},l=Ma(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ma(n,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kc(s)),this._blurMaterial=Yc(s,n,t)}return l}_compileMaterial(n){const t=new At(this._lodPlanes[0],n);this._renderer.compile(t,yi)}_sceneToCubeUV(n,t,i,l,s){const L=new tn(90,1,t,i),T=[1,-1,1,1,1,1],D=[1,1,1,-1,-1,-1],S=this._renderer,E=S.autoClear,A=S.toneMapping;S.getClearColor(Sa),S.toneMapping=Rt,S.autoClear=!1,S.state.buffers.depth.getReversed()&&(S.setRenderTarget(l),S.clearDepth(),S.setRenderTarget(null));const w=new er({name:"PMREM.Background",side:mt,depthWrite:!1,depthTest:!1}),f=new At(new Fn,w);let a=!1;const U=n.background;U?U.isColor&&(w.color.copy(U),n.background=null,a=!0):(w.color.copy(Sa),a=!0);for(let R=0;R<6;R++){const v=R%3;v===0?(L.up.set(0,T[R],0),L.position.set(s.x,s.y,s.z),L.lookAt(s.x+D[R],s.y,s.z)):v===1?(L.up.set(0,0,T[R]),L.position.set(s.x,s.y,s.z),L.lookAt(s.x,s.y+D[R],s.z)):(L.up.set(0,T[R],0),L.position.set(s.x,s.y,s.z),L.lookAt(s.x,s.y,s.z+D[R]));const F=this._cubeSize;Un(l,v*F,R>2?F:0,F,F),S.setRenderTarget(l),a&&S.render(f,L),S.render(n,L)}f.geometry.dispose(),f.material.dispose(),S.toneMapping=A,S.autoClear=E,n.background=U}_textureToCubeUV(n,t){const i=this._renderer,l=n.mapping===Wt||n.mapping===wt;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=xa()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ta());const s=l?this._cubemapMaterial:this._equirectMaterial,m=new At(this._lodPlanes[0],s),d=s.uniforms;d.envMap.value=n;const L=this._cubeSize;Un(t,0,0,3*L,2*L),i.setRenderTarget(t),i.render(m,yi)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const l=this._lodPlanes.length;for(let s=1;s<l;s++){const m=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),d=Ea[(l-s-1)%Ea.length];this._blur(n,s-1,s,m,d)}t.autoClear=i}_blur(n,t,i,l,s){const m=this._pingPongRenderTarget;this._halfBlur(n,m,t,i,l,"latitudinal",s),this._halfBlur(m,n,i,i,l,"longitudinal",s)}_halfBlur(n,t,i,l,s,m,d){const L=this._renderer,T=this._blurMaterial;m!=="latitudinal"&&m!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const D=3,S=new At(this._lodPlanes[l],T),E=T.uniforms,A=this._sizeLods[i]-1,B=isFinite(s)?Math.PI/(2*A):2*Math.PI/(2*Ot-1),w=s/B,f=isFinite(s)?1+Math.floor(D*w):Ot;f>Ot&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ot}`);const a=[];let U=0;for(let N=0;N<Ot;++N){const z=N/w,h=Math.exp(-z*z/2);a.push(h),N===0?U+=h:N<f&&(U+=2*h)}for(let N=0;N<a.length;N++)a[N]=a[N]/U;E.envMap.value=n.texture,E.samples.value=f,E.weights.value=a,E.latitudinal.value=m==="latitudinal",d&&(E.poleAxis.value=d);const{_lodMax:R}=this;E.dTheta.value=B,E.mipInt.value=R-i;const v=this._sizeLods[l],F=3*v*(l>R-$t?l-R+$t:0),b=4*(this._cubeSize-v);Un(t,F,b,3*v,2*v),L.setRenderTarget(t),L.render(S,yi)}}function Kc(e){const n=[],t=[],i=[];let l=e;const s=e-$t+1+ga.length;for(let m=0;m<s;m++){const d=Math.pow(2,l);t.push(d);let L=1/d;m>e-$t?L=ga[m-e+$t-1]:m===0&&(L=0),i.push(L);const T=1/(d-2),D=-T,S=1+T,E=[D,D,S,D,S,S,D,D,S,S,D,S],A=6,B=6,w=3,f=2,a=1,U=new Float32Array(w*B*A),R=new Float32Array(f*B*A),v=new Float32Array(a*B*A);for(let b=0;b<A;b++){const N=b%3*2/3-1,z=b>2?0:-1,h=[N,z,0,N+2/3,z,0,N+2/3,z+1,0,N,z,0,N+2/3,z+1,0,N,z+1,0];U.set(h,w*B*b),R.set(E,f*B*b);const u=[b,b,b,b,b,b];v.set(u,a*B*b)}const F=new Hn;F.setAttribute("position",new nn(U,w)),F.setAttribute("uv",new nn(R,f)),F.setAttribute("faceIndex",new nn(v,a)),n.push(F),l>$t&&l--}return{lodPlanes:n,sizeLods:t,sigmas:i}}r(Kc,"_createPlanes");function Ma(e,n,t){const i=new It(e,n,t);return i.texture.mapping=jt,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}r(Ma,"_createRenderTarget");function Un(e,n,t,i,l){e.viewport.set(n,t,i,l),e.scissor.set(n,t,i,l)}r(Un,"_setViewport");function Yc(e,n,t){const i=new Float32Array(Ot),l=new ke(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:Ot,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Hi(),fragmentShader:`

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
		`,blending:Lt,depthTest:!1,depthWrite:!1})}r(Yc,"_getBlurShader");function Ta(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hi(),fragmentShader:`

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
		`,blending:Lt,depthTest:!1,depthWrite:!1})}r(Ta,"_getEquirectMaterial");function xa(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Lt,depthTest:!1,depthWrite:!1})}r(xa,"_getCubemapMaterial");function Hi(){return`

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
	`}r(Hi,"_getCommonVertexShader");function qc(e){let n=new WeakMap,t=null;function i(d){if(d&&d.isTexture){const L=d.mapping,T=L===pn||L===hn,D=L===Wt||L===wt;if(T||D){let S=n.get(d);const E=S!==void 0?S.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==E)return t===null&&(t=new Gi(e)),S=T?t.fromEquirectangular(d,S):t.fromCubemap(d,S),S.texture.pmremVersion=d.pmremVersion,n.set(d,S),S.texture;if(S!==void 0)return S.texture;{const A=d.image;return T&&A&&A.height>0||D&&A&&l(A)?(t===null&&(t=new Gi(e)),S=T?t.fromEquirectangular(d):t.fromCubemap(d),S.texture.pmremVersion=d.pmremVersion,n.set(d,S),d.addEventListener("dispose",s),S.texture):null}}}return d}r(i,"get");function l(d){let L=0;const T=6;for(let D=0;D<T;D++)d[D]!==void 0&&L++;return L===T}r(l,"isCubeTextureComplete");function s(d){const L=d.target;L.removeEventListener("dispose",s);const T=n.get(L);T!==void 0&&(n.delete(L),T.dispose())}r(s,"onTextureDispose");function m(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return r(m,"dispose"),{get:i,dispose:m}}r(qc,"WebGLCubeUVMaps");function $c(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let l;switch(i){case"WEBGL_depth_texture":l=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=e.getExtension(i)}return n[i]=l,l}return r(t,"getExtension"),{has:r(function(i){return t(i)!==null},"has"),init:r(function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},"init"),get:r(function(i){const l=t(i);return l===null&&Vn("THREE.WebGLRenderer: "+i+" extension not supported."),l},"get")}}r($c,"WebGLExtensions");function Zc(e,n,t,i){const l={},s=new WeakMap;function m(S){const E=S.target;E.index!==null&&n.remove(E.index);for(const B in E.attributes)n.remove(E.attributes[B]);E.removeEventListener("dispose",m),delete l[E.id];const A=s.get(E);A&&(n.remove(A),s.delete(E)),i.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}r(m,"onGeometryDispose");function d(S,E){return l[E.id]===!0||(E.addEventListener("dispose",m),l[E.id]=!0,t.memory.geometries++),E}r(d,"get");function L(S){const E=S.attributes;for(const A in E)n.update(E[A],e.ARRAY_BUFFER)}r(L,"update");function T(S){const E=[],A=S.index,B=S.attributes.position;let w=0;if(A!==null){const U=A.array;w=A.version;for(let R=0,v=U.length;R<v;R+=3){const F=U[R+0],b=U[R+1],N=U[R+2];E.push(F,b,b,N,N,F)}}else if(B!==void 0){const U=B.array;w=B.version;for(let R=0,v=U.length/3-1;R<v;R+=3){const F=R+0,b=R+1,N=R+2;E.push(F,b,b,N,N,F)}}else return;const f=new(ja(E)?tr:nr)(E,1);f.version=w;const a=s.get(S);a&&n.remove(a),s.set(S,f)}r(T,"updateWireframeAttribute");function D(S){const E=s.get(S);if(E){const A=S.index;A!==null&&E.version<A.version&&T(S)}else T(S);return s.get(S)}return r(D,"getWireframeAttribute"),{get:d,update:L,getWireframeAttribute:D}}r(Zc,"WebGLGeometries");function Qc(e,n,t){let i;function l(E){i=E}r(l,"setMode");let s,m;function d(E){s=E.type,m=E.bytesPerElement}r(d,"setIndex");function L(E,A){e.drawElements(i,A,s,E*m),t.update(A,i,1)}r(L,"render");function T(E,A,B){B!==0&&(e.drawElementsInstanced(i,A,s,E*m,B),t.update(A,i,B))}r(T,"renderInstances");function D(E,A,B){if(B===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,A,0,s,E,0,B);let f=0;for(let a=0;a<B;a++)f+=A[a];t.update(f,i,1)}r(D,"renderMultiDraw");function S(E,A,B,w){if(B===0)return;const f=n.get("WEBGL_multi_draw");if(f===null)for(let a=0;a<E.length;a++)T(E[a]/m,A[a],w[a]);else{f.multiDrawElementsInstancedWEBGL(i,A,0,s,E,0,w,0,B);let a=0;for(let U=0;U<B;U++)a+=A[U]*w[U];t.update(a,i,1)}}r(S,"renderMultiDrawInstances"),this.setMode=l,this.setIndex=d,this.render=L,this.renderInstances=T,this.renderMultiDraw=D,this.renderMultiDrawInstances=S}r(Qc,"WebGLIndexedBufferRenderer");function Jc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,m,d){switch(t.calls++,m){case e.TRIANGLES:t.triangles+=d*(s/3);break;case e.LINES:t.lines+=d*(s/2);break;case e.LINE_STRIP:t.lines+=d*(s-1);break;case e.LINE_LOOP:t.lines+=d*s;break;case e.POINTS:t.points+=d*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",m);break}}r(i,"update");function l(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return r(l,"reset"),{memory:n,render:t,programs:null,autoReset:!0,reset:l,update:i}}r(Jc,"WebGLInfo");function jc(e,n,t){const i=new WeakMap,l=new ft;function s(m,d,L){const T=m.morphTargetInfluences,D=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,S=D!==void 0?D.length:0;let E=i.get(d);if(E===void 0||E.count!==S){let h=function(){N.dispose(),i.delete(d),d.removeEventListener("dispose",h)};r(h,"disposeTexture"),E!==void 0&&E.texture.dispose();const A=d.morphAttributes.position!==void 0,B=d.morphAttributes.normal!==void 0,w=d.morphAttributes.color!==void 0,f=d.morphAttributes.position||[],a=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let R=0;A===!0&&(R=1),B===!0&&(R=2),w===!0&&(R=3);let v=d.attributes.position.count*R,F=1;v>n.maxTextureSize&&(F=Math.ceil(v/n.maxTextureSize),v=n.maxTextureSize);const b=new Float32Array(v*F*4*S),N=new kn(b,v,F,S);N.type=Pt,N.needsUpdate=!0;const z=R*4;for(let u=0;u<S;u++){const C=f[u],G=a[u],K=U[u],Y=v*F*4*u;for(let Z=0;Z<C.count;Z++){const X=Z*z;A===!0&&(l.fromBufferAttribute(C,Z),b[Y+X+0]=l.x,b[Y+X+1]=l.y,b[Y+X+2]=l.z,b[Y+X+3]=0),B===!0&&(l.fromBufferAttribute(G,Z),b[Y+X+4]=l.x,b[Y+X+5]=l.y,b[Y+X+6]=l.z,b[Y+X+7]=0),w===!0&&(l.fromBufferAttribute(K,Z),b[Y+X+8]=l.x,b[Y+X+9]=l.y,b[Y+X+10]=l.z,b[Y+X+11]=K.itemSize===4?l.w:1)}}E={count:S,texture:N,size:new lt(v,F)},i.set(d,E),d.addEventListener("dispose",h)}if(m.isInstancedMesh===!0&&m.morphTexture!==null)L.getUniforms().setValue(e,"morphTexture",m.morphTexture,t);else{let A=0;for(let w=0;w<T.length;w++)A+=T[w];const B=d.morphTargetsRelative?1:1-A;L.getUniforms().setValue(e,"morphTargetBaseInfluence",B),L.getUniforms().setValue(e,"morphTargetInfluences",T)}L.getUniforms().setValue(e,"morphTargetsTexture",E.texture,t),L.getUniforms().setValue(e,"morphTargetsTextureSize",E.size)}return r(s,"update"),{update:s}}r(jc,"WebGLMorphtargets");function el(e,n,t,i){let l=new WeakMap;function s(L){const T=i.render.frame,D=L.geometry,S=n.get(L,D);if(l.get(S)!==T&&(n.update(S),l.set(S,T)),L.isInstancedMesh&&(L.hasEventListener("dispose",d)===!1&&L.addEventListener("dispose",d),l.get(L)!==T&&(t.update(L.instanceMatrix,e.ARRAY_BUFFER),L.instanceColor!==null&&t.update(L.instanceColor,e.ARRAY_BUFFER),l.set(L,T))),L.isSkinnedMesh){const E=L.skeleton;l.get(E)!==T&&(E.update(),l.set(E,T))}return S}r(s,"update");function m(){l=new WeakMap}r(m,"dispose");function d(L){const T=L.target;T.removeEventListener("dispose",d),t.remove(T.instanceMatrix),T.instanceColor!==null&&t.remove(T.instanceColor)}return r(d,"onInstancedMeshDispose"),{update:s,dispose:m}}r(el,"WebGLObjects");const Aa=new ar,Ra=new zn(1,1),Ca=new kn,ba=new rr,Pa=new ir,La=[],Ua=[],Da=new Float32Array(16),wa=new Float32Array(9),Ia=new Float32Array(4);function Qt(e,n,t){const i=e[0];if(i<=0||i>0)return e;const l=n*t;let s=La[l];if(s===void 0&&(s=new Float32Array(l),La[l]=s),n!==0){i.toArray(s,0);for(let m=1,d=0;m!==n;++m)d+=t,e[m].toArray(s,d)}return s}r(Qt,"flatten");function rt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}r(rt,"arraysEqual");function at(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}r(at,"copyArray");function Dn(e,n){let t=Ua[n];t===void 0&&(t=new Int32Array(n),Ua[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}r(Dn,"allocTexUnits");function tl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}r(tl,"setValueV1f");function nl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2fv(this.addr,n),at(t,n)}}r(nl,"setValueV2f");function il(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(rt(t,n))return;e.uniform3fv(this.addr,n),at(t,n)}}r(il,"setValueV3f");function rl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4fv(this.addr,n),at(t,n)}}r(rl,"setValueV4f");function al(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;Ia.set(i),e.uniformMatrix2fv(this.addr,!1,Ia),at(t,i)}}r(al,"setValueM2");function ol(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;wa.set(i),e.uniformMatrix3fv(this.addr,!1,wa),at(t,i)}}r(ol,"setValueM3");function sl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;Da.set(i),e.uniformMatrix4fv(this.addr,!1,Da),at(t,i)}}r(sl,"setValueM4");function cl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}r(cl,"setValueV1i");function ll(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2iv(this.addr,n),at(t,n)}}r(ll,"setValueV2i");function fl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(rt(t,n))return;e.uniform3iv(this.addr,n),at(t,n)}}r(fl,"setValueV3i");function dl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4iv(this.addr,n),at(t,n)}}r(dl,"setValueV4i");function ul(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}r(ul,"setValueV1ui");function pl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2uiv(this.addr,n),at(t,n)}}r(pl,"setValueV2ui");function hl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(rt(t,n))return;e.uniform3uiv(this.addr,n),at(t,n)}}r(hl,"setValueV3ui");function ml(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4uiv(this.addr,n),at(t,n)}}r(ml,"setValueV4ui");function _l(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_2D_SHADOW?(Ra.compareFunction=Wn,s=Ra):s=Aa,t.setTexture2D(n||s,l)}r(_l,"setValueT1");function vl(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture3D(n||ba,l)}r(vl,"setValueT3D1");function gl(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTextureCube(n||Pa,l)}r(gl,"setValueT6");function Sl(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture2DArray(n||Ca,l)}r(Sl,"setValueT2DArray1");function El(e){switch(e){case 5126:return tl;case 35664:return nl;case 35665:return il;case 35666:return rl;case 35674:return al;case 35675:return ol;case 35676:return sl;case 5124:case 35670:return cl;case 35667:case 35671:return ll;case 35668:case 35672:return fl;case 35669:case 35673:return dl;case 5125:return ul;case 36294:return pl;case 36295:return hl;case 36296:return ml;case 35678:case 36198:case 36298:case 36306:case 35682:return _l;case 35679:case 36299:case 36307:return vl;case 35680:case 36300:case 36308:case 36293:return gl;case 36289:case 36303:case 36311:case 36292:return Sl}}r(El,"getSingularSetter");function Ml(e,n){e.uniform1fv(this.addr,n)}r(Ml,"setValueV1fArray");function Tl(e,n){const t=Qt(n,this.size,2);e.uniform2fv(this.addr,t)}r(Tl,"setValueV2fArray");function xl(e,n){const t=Qt(n,this.size,3);e.uniform3fv(this.addr,t)}r(xl,"setValueV3fArray");function Al(e,n){const t=Qt(n,this.size,4);e.uniform4fv(this.addr,t)}r(Al,"setValueV4fArray");function Rl(e,n){const t=Qt(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}r(Rl,"setValueM2Array");function Cl(e,n){const t=Qt(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}r(Cl,"setValueM3Array");function bl(e,n){const t=Qt(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}r(bl,"setValueM4Array");function Pl(e,n){e.uniform1iv(this.addr,n)}r(Pl,"setValueV1iArray");function Ll(e,n){e.uniform2iv(this.addr,n)}r(Ll,"setValueV2iArray");function Ul(e,n){e.uniform3iv(this.addr,n)}r(Ul,"setValueV3iArray");function Dl(e,n){e.uniform4iv(this.addr,n)}r(Dl,"setValueV4iArray");function wl(e,n){e.uniform1uiv(this.addr,n)}r(wl,"setValueV1uiArray");function Il(e,n){e.uniform2uiv(this.addr,n)}r(Il,"setValueV2uiArray");function yl(e,n){e.uniform3uiv(this.addr,n)}r(yl,"setValueV3uiArray");function Nl(e,n){e.uniform4uiv(this.addr,n)}r(Nl,"setValueV4uiArray");function Fl(e,n,t){const i=this.cache,l=n.length,s=Dn(t,l);rt(i,s)||(e.uniform1iv(this.addr,s),at(i,s));for(let m=0;m!==l;++m)t.setTexture2D(n[m]||Aa,s[m])}r(Fl,"setValueT1Array");function Ol(e,n,t){const i=this.cache,l=n.length,s=Dn(t,l);rt(i,s)||(e.uniform1iv(this.addr,s),at(i,s));for(let m=0;m!==l;++m)t.setTexture3D(n[m]||ba,s[m])}r(Ol,"setValueT3DArray");function Bl(e,n,t){const i=this.cache,l=n.length,s=Dn(t,l);rt(i,s)||(e.uniform1iv(this.addr,s),at(i,s));for(let m=0;m!==l;++m)t.setTextureCube(n[m]||Pa,s[m])}r(Bl,"setValueT6Array");function Gl(e,n,t){const i=this.cache,l=n.length,s=Dn(t,l);rt(i,s)||(e.uniform1iv(this.addr,s),at(i,s));for(let m=0;m!==l;++m)t.setTexture2DArray(n[m]||Ca,s[m])}r(Gl,"setValueT2DArrayArray");function Hl(e){switch(e){case 5126:return Ml;case 35664:return Tl;case 35665:return xl;case 35666:return Al;case 35674:return Rl;case 35675:return Cl;case 35676:return bl;case 5124:case 35670:return Pl;case 35667:case 35671:return Ll;case 35668:case 35672:return Ul;case 35669:case 35673:return Dl;case 5125:return wl;case 36294:return Il;case 36295:return yl;case 36296:return Nl;case 35678:case 36198:case 36298:case 36306:case 35682:return Fl;case 35679:case 36299:case 36307:return Ol;case 35680:case 36300:case 36308:case 36293:return Bl;case 36289:case 36303:case 36311:case 36292:return Gl}}r(Hl,"getPureArraySetter");class Vl{static{r(this,"SingleUniform")}constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=El(t.type)}}class kl{static{r(this,"PureArrayUniform")}constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hl(t.type)}}class Wl{static{r(this,"StructuredUniform")}constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const l=this.seq;for(let s=0,m=l.length;s!==m;++s){const d=l[s];d.setValue(n,t[d.id],i)}}}const Vi=/(\w+)(\])?(\[|\.)?/g;function ya(e,n){e.seq.push(n),e.map[n.id]=n}r(ya,"addUniform");function zl(e,n,t){const i=e.name,l=i.length;for(Vi.lastIndex=0;;){const s=Vi.exec(i),m=Vi.lastIndex;let d=s[1];const L=s[2]==="]",T=s[3];if(L&&(d=d|0),T===void 0||T==="["&&m+2===l){ya(t,T===void 0?new Vl(d,e,n):new kl(d,e,n));break}else{let S=t.map[d];S===void 0&&(S=new Wl(d),ya(t,S)),t=S}}}r(zl,"parseUniform");class wn{static{r(this,"WebGLUniforms")}constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){const s=n.getActiveUniform(t,l),m=n.getUniformLocation(t,s.name);zl(s,m,this)}}setValue(n,t,i,l){const s=this.map[t];s!==void 0&&s.setValue(n,i,l)}setOptional(n,t,i){const l=t[i];l!==void 0&&this.setValue(n,i,l)}static upload(n,t,i,l){for(let s=0,m=t.length;s!==m;++s){const d=t[s],L=i[d.id];L.needsUpdate!==!1&&d.setValue(n,L.value,l)}}static seqWithValue(n,t){const i=[];for(let l=0,s=n.length;l!==s;++l){const m=n[l];m.id in t&&i.push(m)}return i}}function Na(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}r(Na,"WebGLShader");const Xl=37297;let Kl=0;function Yl(e,n){const t=e.split(`
`),i=[],l=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let m=l;m<s;m++){const d=m+1;i.push(`${d===n?">":" "} ${d}: ${t[m]}`)}return i.join(`
`)}r(Yl,"handleSource");const Fa=new Oe;function ql(e){it._getMatrix(Fa,it.workingColorSpace,e);const n=`mat3( ${Fa.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(e)){case Yn:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}r(ql,"getEncodingComponents");function Oa(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const m=/ERROR: 0:(\d+)/.exec(s);if(m){const d=parseInt(m[1]);return t.toUpperCase()+`

`+s+`

`+Yl(e.getShaderSource(n),d)}else return s}r(Oa,"getShaderErrors");function $l(e,n){const t=ql(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}r($l,"getTexelEncodingFunction");function Zl(e,n){let t;switch(n){case pr:t="Linear";break;case ur:t="Reinhard";break;case dr:t="Cineon";break;case fr:t="ACESFilmic";break;case lr:t="AgX";break;case cr:t="Neutral";break;case sr:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}r(Zl,"getToneMappingFunction");const In=new ke;function Ql(){it.getLuminanceCoefficients(In);const e=In.x.toFixed(4),n=In.y.toFixed(4),t=In.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}r(Ql,"getLuminanceFunction");function Jl(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fn).join(`
`)}r(Jl,"generateVertexExtensions");function jl(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}r(jl,"generateDefines");function ef(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let l=0;l<i;l++){const s=e.getActiveAttrib(n,l),m=s.name;let d=1;s.type===e.FLOAT_MAT2&&(d=2),s.type===e.FLOAT_MAT3&&(d=3),s.type===e.FLOAT_MAT4&&(d=4),t[m]={type:s.type,location:e.getAttribLocation(n,m),locationSize:d}}return t}r(ef,"fetchAttributeLocations");function fn(e){return e!==""}r(fn,"filterEmptyLine");function Ba(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}r(Ba,"replaceLightNums");function Ga(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}r(Ga,"replaceClippingPlaneNums");const tf=/^[ \t]*#include +<([\w\d./]+)>/gm;function ki(e){return e.replace(tf,rf)}r(ki,"resolveIncludes");const nf=new Map;function rf(e,n){let t=we[n];if(t===void 0){const i=nf.get(n);if(i!==void 0)t=we[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return ki(t)}r(rf,"includeReplacer");const af=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ha(e){return e.replace(af,of)}r(Ha,"unrollLoops");function of(e,n,t,i){let l="";for(let s=parseInt(n);s<parseInt(t);s++)l+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return l}r(of,"loopReplacer");function Va(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}r(Va,"generatePrecision");function sf(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Kn?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===or?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Mt&&(n="SHADOWMAP_TYPE_VSM"),n}r(sf,"generateShadowMapTypeDefine");function cf(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Wt:case wt:n="ENVMAP_TYPE_CUBE";break;case jt:n="ENVMAP_TYPE_CUBE_UV";break}return n}r(cf,"generateEnvMapTypeDefine");function lf(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case wt:n="ENVMAP_MODE_REFRACTION";break}return n}r(lf,"generateEnvMapModeDefine");function ff(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case _r:n="ENVMAP_BLENDING_MULTIPLY";break;case mr:n="ENVMAP_BLENDING_MIX";break;case hr:n="ENVMAP_BLENDING_ADD";break}return n}r(ff,"generateEnvMapBlendingDefine");function df(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}r(df,"generateCubeUVSize");function uf(e,n,t,i){const l=e.getContext(),s=t.defines;let m=t.vertexShader,d=t.fragmentShader;const L=sf(t),T=cf(t),D=lf(t),S=ff(t),E=df(t),A=Jl(t),B=jl(s),w=l.createProgram();let f,a,U=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,B].filter(fn).join(`
`),f.length>0&&(f+=`
`),a=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,B].filter(fn).join(`
`),a.length>0&&(a+=`
`)):(f=[Va(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,B,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+D:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+L:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fn).join(`
`),a=[Va(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,B,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+T:"",t.envMap?"#define "+D:"",t.envMap?"#define "+S:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+L:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rt?"#define TONE_MAPPING":"",t.toneMapping!==Rt?we.tonemapping_pars_fragment:"",t.toneMapping!==Rt?Zl("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,$l("linearToOutputTexel",t.outputColorSpace),Ql(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fn).join(`
`)),m=ki(m),m=Ba(m,t),m=Ga(m,t),d=ki(d),d=Ba(d,t),d=Ga(d,t),m=Ha(m),d=Ha(d),t.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,f=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,a=["#define varying in",t.glslVersion===Xn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+a);const R=U+f+m,v=U+a+d,F=Na(l,l.VERTEX_SHADER,R),b=Na(l,l.FRAGMENT_SHADER,v);l.attachShader(w,F),l.attachShader(w,b),t.index0AttributeName!==void 0?l.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function N(C){if(e.debug.checkShaderErrors){const G=l.getProgramInfoLog(w)||"",K=l.getShaderInfoLog(F)||"",Y=l.getShaderInfoLog(b)||"",Z=G.trim(),X=K.trim(),ie=Y.trim();let V=!0,ge=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(l,w,F,b);else{const xe=Oa(l,F,"vertex"),Ie=Oa(l,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Z+`
`+xe+`
`+Ie)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||ie==="")&&(ge=!1);ge&&(C.diagnostics={runnable:V,programLog:Z,vertexShader:{log:X,prefix:f},fragmentShader:{log:ie,prefix:a}})}l.deleteShader(F),l.deleteShader(b),z=new wn(l,w),h=ef(l,w)}r(N,"onFirstUse");let z;this.getUniforms=function(){return z===void 0&&N(this),z};let h;this.getAttributes=function(){return h===void 0&&N(this),h};let u=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return u===!1&&(u=l.getProgramParameter(w,Xl)),u},this.destroy=function(){i.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kl++,this.cacheKey=n,this.usedTimes=1,this.program=w,this.vertexShader=F,this.fragmentShader=b,this}r(uf,"WebGLProgram");let pf=0;class hf{static{r(this,"WebGLShaderCache")}constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,l=this._getShaderStage(t),s=this._getShaderStage(i),m=this._getShaderCacheForMaterial(n);return m.has(l)===!1&&(m.add(l),l.usedTimes++),m.has(s)===!1&&(m.add(s),s.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new mf(n),t.set(n,i)),i}}class mf{static{r(this,"WebGLShaderStage")}constructor(n){this.id=pf++,this.code=n,this.usedTimes=0}}function _f(e,n,t,i,l,s,m){const d=new Er,L=new hf,T=new Set,D=[],S=l.logarithmicDepthBuffer,E=l.vertexTextures;let A=l.precision;const B={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(h){return T.add(h),h===0?"uv":`uv${h}`}r(w,"getChannel");function f(h,u,C,G,K){const Y=G.fog,Z=K.geometry,X=h.isMeshStandardMaterial?G.environment:null,ie=(h.isMeshStandardMaterial?t:n).get(h.envMap||X),V=ie&&ie.mapping===jt?ie.image.height:null,ge=B[h.type];h.precision!==null&&(A=l.getMaxPrecision(h.precision),A!==h.precision&&console.warn("THREE.WebGLProgram.getParameters:",h.precision,"not supported, using",A,"instead."));const xe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ie=xe!==void 0?xe.length:0;let Ge=0;Z.morphAttributes.position!==void 0&&(Ge=1),Z.morphAttributes.normal!==void 0&&(Ge=2),Z.morphAttributes.color!==void 0&&(Ge=3);let tt,je,We,k;if(ge){const He=gt[ge];tt=He.vertexShader,je=He.fragmentShader}else tt=h.vertexShader,je=h.fragmentShader,L.update(h),We=L.getVertexShaderID(h),k=L.getFragmentShaderID(h);const $=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),Pe=K.isInstancedMesh===!0,Ee=K.isBatchedMesh===!0,Fe=!!h.map,st=!!h.matcap,_=!!ie,$e=!!h.aoMap,Ue=!!h.lightMap,Ce=!!h.bumpMap,pe=!!h.normalMap,Ze=!!h.displacementMap,he=!!h.emissiveMap,ye=!!h.metalnessMap,ot=!!h.roughnessMap,nt=h.anisotropy>0,p=h.clearcoat>0,o=h.dispersion>0,P=h.iridescence>0,H=h.sheen>0,q=h.transmission>0,O=nt&&!!h.anisotropyMap,Se=p&&!!h.clearcoatMap,te=p&&!!h.clearcoatNormalMap,me=p&&!!h.clearcoatRoughnessMap,_e=P&&!!h.iridescenceMap,j=P&&!!h.iridescenceThicknessMap,se=H&&!!h.sheenColorMap,Re=H&&!!h.sheenRoughnessMap,ve=!!h.specularMap,ae=!!h.specularColorMap,De=!!h.specularIntensityMap,g=q&&!!h.transmissionMap,ee=q&&!!h.thicknessMap,ne=!!h.gradientMap,le=!!h.alphaMap,Q=h.alphaTest>0,W=!!h.alphaHash,ue=!!h.extensions;let Le=Rt;h.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Le=e.toneMapping);const Xe={shaderID:ge,shaderType:h.type,shaderName:h.name,vertexShader:tt,fragmentShader:je,defines:h.defines,customVertexShaderID:We,customFragmentShaderID:k,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:A,batching:Ee,batchingColor:Ee&&K._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&K.instanceColor!==null,instancingMorph:Pe&&K.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:$===null?e.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:rn,alphaToCoverage:!!h.alphaToCoverage,map:Fe,matcap:st,envMap:_,envMapMode:_&&ie.mapping,envMapCubeUVHeight:V,aoMap:$e,lightMap:Ue,bumpMap:Ce,normalMap:pe,displacementMap:E&&Ze,emissiveMap:he,normalMapObjectSpace:pe&&h.normalMapType===Sr,normalMapTangentSpace:pe&&h.normalMapType===gr,metalnessMap:ye,roughnessMap:ot,anisotropy:nt,anisotropyMap:O,clearcoat:p,clearcoatMap:Se,clearcoatNormalMap:te,clearcoatRoughnessMap:me,dispersion:o,iridescence:P,iridescenceMap:_e,iridescenceThicknessMap:j,sheen:H,sheenColorMap:se,sheenRoughnessMap:Re,specularMap:ve,specularColorMap:ae,specularIntensityMap:De,transmission:q,transmissionMap:g,thicknessMap:ee,gradientMap:ne,opaque:h.transparent===!1&&h.blending===an&&h.alphaToCoverage===!1,alphaMap:le,alphaTest:Q,alphaHash:W,combine:h.combine,mapUv:Fe&&w(h.map.channel),aoMapUv:$e&&w(h.aoMap.channel),lightMapUv:Ue&&w(h.lightMap.channel),bumpMapUv:Ce&&w(h.bumpMap.channel),normalMapUv:pe&&w(h.normalMap.channel),displacementMapUv:Ze&&w(h.displacementMap.channel),emissiveMapUv:he&&w(h.emissiveMap.channel),metalnessMapUv:ye&&w(h.metalnessMap.channel),roughnessMapUv:ot&&w(h.roughnessMap.channel),anisotropyMapUv:O&&w(h.anisotropyMap.channel),clearcoatMapUv:Se&&w(h.clearcoatMap.channel),clearcoatNormalMapUv:te&&w(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&w(h.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&w(h.iridescenceMap.channel),iridescenceThicknessMapUv:j&&w(h.iridescenceThicknessMap.channel),sheenColorMapUv:se&&w(h.sheenColorMap.channel),sheenRoughnessMapUv:Re&&w(h.sheenRoughnessMap.channel),specularMapUv:ve&&w(h.specularMap.channel),specularColorMapUv:ae&&w(h.specularColorMap.channel),specularIntensityMapUv:De&&w(h.specularIntensityMap.channel),transmissionMapUv:g&&w(h.transmissionMap.channel),thicknessMapUv:ee&&w(h.thicknessMap.channel),alphaMapUv:le&&w(h.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(pe||nt),vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!Z.attributes.uv&&(Fe||le),fog:!!Y,useFog:h.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:h.flatShading===!0&&h.wireframe===!1,sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:fe,skinning:K.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Ge,numDirLights:u.directional.length,numPointLights:u.point.length,numSpotLights:u.spot.length,numSpotLightMaps:u.spotLightMap.length,numRectAreaLights:u.rectArea.length,numHemiLights:u.hemi.length,numDirLightShadows:u.directionalShadowMap.length,numPointLightShadows:u.pointShadowMap.length,numSpotLightShadows:u.spotShadowMap.length,numSpotLightShadowsWithMaps:u.numSpotLightShadowsWithMaps,numLightProbes:u.numLightProbes,numClippingPlanes:m.numPlanes,numClipIntersection:m.numIntersection,dithering:h.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:Fe&&h.map.isVideoTexture===!0&&it.getTransfer(h.map.colorSpace)===Ke,decodeVideoTextureEmissive:he&&h.emissiveMap.isVideoTexture===!0&&it.getTransfer(h.emissiveMap.colorSpace)===Ke,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Tt,flipSided:h.side===mt,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:ue&&h.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&h.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Xe.vertexUv1s=T.has(1),Xe.vertexUv2s=T.has(2),Xe.vertexUv3s=T.has(3),T.clear(),Xe}r(f,"getParameters");function a(h){const u=[];if(h.shaderID?u.push(h.shaderID):(u.push(h.customVertexShaderID),u.push(h.customFragmentShaderID)),h.defines!==void 0)for(const C in h.defines)u.push(C),u.push(h.defines[C]);return h.isRawShaderMaterial===!1&&(U(u,h),R(u,h),u.push(e.outputColorSpace)),u.push(h.customProgramCacheKey),u.join()}r(a,"getProgramCacheKey");function U(h,u){h.push(u.precision),h.push(u.outputColorSpace),h.push(u.envMapMode),h.push(u.envMapCubeUVHeight),h.push(u.mapUv),h.push(u.alphaMapUv),h.push(u.lightMapUv),h.push(u.aoMapUv),h.push(u.bumpMapUv),h.push(u.normalMapUv),h.push(u.displacementMapUv),h.push(u.emissiveMapUv),h.push(u.metalnessMapUv),h.push(u.roughnessMapUv),h.push(u.anisotropyMapUv),h.push(u.clearcoatMapUv),h.push(u.clearcoatNormalMapUv),h.push(u.clearcoatRoughnessMapUv),h.push(u.iridescenceMapUv),h.push(u.iridescenceThicknessMapUv),h.push(u.sheenColorMapUv),h.push(u.sheenRoughnessMapUv),h.push(u.specularMapUv),h.push(u.specularColorMapUv),h.push(u.specularIntensityMapUv),h.push(u.transmissionMapUv),h.push(u.thicknessMapUv),h.push(u.combine),h.push(u.fogExp2),h.push(u.sizeAttenuation),h.push(u.morphTargetsCount),h.push(u.morphAttributeCount),h.push(u.numDirLights),h.push(u.numPointLights),h.push(u.numSpotLights),h.push(u.numSpotLightMaps),h.push(u.numHemiLights),h.push(u.numRectAreaLights),h.push(u.numDirLightShadows),h.push(u.numPointLightShadows),h.push(u.numSpotLightShadows),h.push(u.numSpotLightShadowsWithMaps),h.push(u.numLightProbes),h.push(u.shadowMapType),h.push(u.toneMapping),h.push(u.numClippingPlanes),h.push(u.numClipIntersection),h.push(u.depthPacking)}r(U,"getProgramCacheKeyParameters");function R(h,u){d.disableAll(),u.supportsVertexTextures&&d.enable(0),u.instancing&&d.enable(1),u.instancingColor&&d.enable(2),u.instancingMorph&&d.enable(3),u.matcap&&d.enable(4),u.envMap&&d.enable(5),u.normalMapObjectSpace&&d.enable(6),u.normalMapTangentSpace&&d.enable(7),u.clearcoat&&d.enable(8),u.iridescence&&d.enable(9),u.alphaTest&&d.enable(10),u.vertexColors&&d.enable(11),u.vertexAlphas&&d.enable(12),u.vertexUv1s&&d.enable(13),u.vertexUv2s&&d.enable(14),u.vertexUv3s&&d.enable(15),u.vertexTangents&&d.enable(16),u.anisotropy&&d.enable(17),u.alphaHash&&d.enable(18),u.batching&&d.enable(19),u.dispersion&&d.enable(20),u.batchingColor&&d.enable(21),u.gradientMap&&d.enable(22),h.push(d.mask),d.disableAll(),u.fog&&d.enable(0),u.useFog&&d.enable(1),u.flatShading&&d.enable(2),u.logarithmicDepthBuffer&&d.enable(3),u.reversedDepthBuffer&&d.enable(4),u.skinning&&d.enable(5),u.morphTargets&&d.enable(6),u.morphNormals&&d.enable(7),u.morphColors&&d.enable(8),u.premultipliedAlpha&&d.enable(9),u.shadowMapEnabled&&d.enable(10),u.doubleSided&&d.enable(11),u.flipSided&&d.enable(12),u.useDepthPacking&&d.enable(13),u.dithering&&d.enable(14),u.transmission&&d.enable(15),u.sheen&&d.enable(16),u.opaque&&d.enable(17),u.pointsUvs&&d.enable(18),u.decodeVideoTexture&&d.enable(19),u.decodeVideoTextureEmissive&&d.enable(20),u.alphaToCoverage&&d.enable(21),h.push(d.mask)}r(R,"getProgramCacheKeyBooleans");function v(h){const u=B[h.type];let C;if(u){const G=gt[u];C=vr.clone(G.uniforms)}else C=h.uniforms;return C}r(v,"getUniforms");function F(h,u){let C;for(let G=0,K=D.length;G<K;G++){const Y=D[G];if(Y.cacheKey===u){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new uf(e,u,h,s),D.push(C)),C}r(F,"acquireProgram");function b(h){if(--h.usedTimes===0){const u=D.indexOf(h);D[u]=D[D.length-1],D.pop(),h.destroy()}}r(b,"releaseProgram");function N(h){L.remove(h)}r(N,"releaseShaderCache");function z(){L.dispose()}return r(z,"dispose"),{getParameters:f,getProgramCacheKey:a,getUniforms:v,acquireProgram:F,releaseProgram:b,releaseShaderCache:N,programs:D,dispose:z}}r(_f,"WebGLPrograms");function vf(){let e=new WeakMap;function n(m){return e.has(m)}r(n,"has");function t(m){let d=e.get(m);return d===void 0&&(d={},e.set(m,d)),d}r(t,"get");function i(m){e.delete(m)}r(i,"remove");function l(m,d,L){e.get(m)[d]=L}r(l,"update");function s(){e=new WeakMap}return r(s,"dispose"),{has:n,get:t,remove:i,update:l,dispose:s}}r(vf,"WebGLProperties");function gf(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}r(gf,"painterSortStable");function ka(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}r(ka,"reversePainterSortStable");function Wa(){const e=[];let n=0;const t=[],i=[],l=[];function s(){n=0,t.length=0,i.length=0,l.length=0}r(s,"init");function m(S,E,A,B,w,f){let a=e[n];return a===void 0?(a={id:S.id,object:S,geometry:E,material:A,groupOrder:B,renderOrder:S.renderOrder,z:w,group:f},e[n]=a):(a.id=S.id,a.object=S,a.geometry=E,a.material=A,a.groupOrder=B,a.renderOrder=S.renderOrder,a.z=w,a.group=f),n++,a}r(m,"getNextRenderItem");function d(S,E,A,B,w,f){const a=m(S,E,A,B,w,f);A.transmission>0?i.push(a):A.transparent===!0?l.push(a):t.push(a)}r(d,"push");function L(S,E,A,B,w,f){const a=m(S,E,A,B,w,f);A.transmission>0?i.unshift(a):A.transparent===!0?l.unshift(a):t.unshift(a)}r(L,"unshift");function T(S,E){t.length>1&&t.sort(S||gf),i.length>1&&i.sort(E||ka),l.length>1&&l.sort(E||ka)}r(T,"sort");function D(){for(let S=n,E=e.length;S<E;S++){const A=e[S];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return r(D,"finish"),{opaque:t,transmissive:i,transparent:l,init:s,push:d,unshift:L,finish:D,sort:T}}r(Wa,"WebGLRenderList");function Sf(){let e=new WeakMap;function n(i,l){const s=e.get(i);let m;return s===void 0?(m=new Wa,e.set(i,[m])):l>=s.length?(m=new Wa,s.push(m)):m=s[l],m}r(n,"get");function t(){e=new WeakMap}return r(t,"dispose"),{get:n,dispose:t}}r(Sf,"WebGLRenderLists");function Ef(){const e={};return{get:r(function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new ke,color:new qe};break;case"SpotLight":t={position:new ke,direction:new ke,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ke,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ke,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new ke,halfWidth:new ke,halfHeight:new ke};break}return e[n.id]=t,t},"get")}}r(Ef,"UniformsCache");function Mf(){const e={};return{get:r(function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t},"get")}}r(Mf,"ShadowUniformsCache");let Tf=0;function xf(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}r(xf,"shadowCastingAndTexturingLightsFirst");function Af(e){const n=new Ef,t=Mf(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let T=0;T<9;T++)i.probe.push(new ke);const l=new ke,s=new Vt,m=new Vt;function d(T){let D=0,S=0,E=0;for(let h=0;h<9;h++)i.probe[h].set(0,0,0);let A=0,B=0,w=0,f=0,a=0,U=0,R=0,v=0,F=0,b=0,N=0;T.sort(xf);for(let h=0,u=T.length;h<u;h++){const C=T[h],G=C.color,K=C.intensity,Y=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)D+=G.r*K,S+=G.g*K,E+=G.b*K;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],K);N++}else if(C.isDirectionalLight){const X=n.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const ie=C.shadow,V=t.get(C);V.shadowIntensity=ie.intensity,V.shadowBias=ie.bias,V.shadowNormalBias=ie.normalBias,V.shadowRadius=ie.radius,V.shadowMapSize=ie.mapSize,i.directionalShadow[A]=V,i.directionalShadowMap[A]=Z,i.directionalShadowMatrix[A]=C.shadow.matrix,U++}i.directional[A]=X,A++}else if(C.isSpotLight){const X=n.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(G).multiplyScalar(K),X.distance=Y,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[w]=X;const ie=C.shadow;if(C.map&&(i.spotLightMap[F]=C.map,F++,ie.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[w]=ie.matrix,C.castShadow){const V=t.get(C);V.shadowIntensity=ie.intensity,V.shadowBias=ie.bias,V.shadowNormalBias=ie.normalBias,V.shadowRadius=ie.radius,V.shadowMapSize=ie.mapSize,i.spotShadow[w]=V,i.spotShadowMap[w]=Z,v++}w++}else if(C.isRectAreaLight){const X=n.get(C);X.color.copy(G).multiplyScalar(K),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[f]=X,f++}else if(C.isPointLight){const X=n.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const ie=C.shadow,V=t.get(C);V.shadowIntensity=ie.intensity,V.shadowBias=ie.bias,V.shadowNormalBias=ie.normalBias,V.shadowRadius=ie.radius,V.shadowMapSize=ie.mapSize,V.shadowCameraNear=ie.camera.near,V.shadowCameraFar=ie.camera.far,i.pointShadow[B]=V,i.pointShadowMap[B]=Z,i.pointShadowMatrix[B]=C.shadow.matrix,R++}i.point[B]=X,B++}else if(C.isHemisphereLight){const X=n.get(C);X.skyColor.copy(C.color).multiplyScalar(K),X.groundColor.copy(C.groundColor).multiplyScalar(K),i.hemi[a]=X,a++}}f>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=D,i.ambient[1]=S,i.ambient[2]=E;const z=i.hash;(z.directionalLength!==A||z.pointLength!==B||z.spotLength!==w||z.rectAreaLength!==f||z.hemiLength!==a||z.numDirectionalShadows!==U||z.numPointShadows!==R||z.numSpotShadows!==v||z.numSpotMaps!==F||z.numLightProbes!==N)&&(i.directional.length=A,i.spot.length=w,i.rectArea.length=f,i.point.length=B,i.hemi.length=a,i.directionalShadow.length=U,i.directionalShadowMap.length=U,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=U,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=v+F-b,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=N,z.directionalLength=A,z.pointLength=B,z.spotLength=w,z.rectAreaLength=f,z.hemiLength=a,z.numDirectionalShadows=U,z.numPointShadows=R,z.numSpotShadows=v,z.numSpotMaps=F,z.numLightProbes=N,i.version=Tf++)}r(d,"setup");function L(T,D){let S=0,E=0,A=0,B=0,w=0;const f=D.matrixWorldInverse;for(let a=0,U=T.length;a<U;a++){const R=T[a];if(R.isDirectionalLight){const v=i.directional[S];v.direction.setFromMatrixPosition(R.matrixWorld),l.setFromMatrixPosition(R.target.matrixWorld),v.direction.sub(l),v.direction.transformDirection(f),S++}else if(R.isSpotLight){const v=i.spot[A];v.position.setFromMatrixPosition(R.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(R.matrixWorld),l.setFromMatrixPosition(R.target.matrixWorld),v.direction.sub(l),v.direction.transformDirection(f),A++}else if(R.isRectAreaLight){const v=i.rectArea[B];v.position.setFromMatrixPosition(R.matrixWorld),v.position.applyMatrix4(f),m.identity(),s.copy(R.matrixWorld),s.premultiply(f),m.extractRotation(s),v.halfWidth.set(R.width*.5,0,0),v.halfHeight.set(0,R.height*.5,0),v.halfWidth.applyMatrix4(m),v.halfHeight.applyMatrix4(m),B++}else if(R.isPointLight){const v=i.point[E];v.position.setFromMatrixPosition(R.matrixWorld),v.position.applyMatrix4(f),E++}else if(R.isHemisphereLight){const v=i.hemi[w];v.direction.setFromMatrixPosition(R.matrixWorld),v.direction.transformDirection(f),w++}}}return r(L,"setupView"),{setup:d,setupView:L,state:i}}r(Af,"WebGLLights");function za(e){const n=new Af(e),t=[],i=[];function l(D){T.camera=D,t.length=0,i.length=0}r(l,"init");function s(D){t.push(D)}r(s,"pushLight");function m(D){i.push(D)}r(m,"pushShadow");function d(){n.setup(t)}r(d,"setupLights");function L(D){n.setupView(t,D)}r(L,"setupLightsView");const T={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:l,state:T,setupLights:d,setupLightsView:L,pushLight:s,pushShadow:m}}r(za,"WebGLRenderState");function Rf(e){let n=new WeakMap;function t(l,s=0){const m=n.get(l);let d;return m===void 0?(d=new za(e),n.set(l,[d])):s>=m.length?(d=new za(e),m.push(d)):d=m[s],d}r(t,"get");function i(){n=new WeakMap}return r(i,"dispose"),{get:t,dispose:i}}r(Rf,"WebGLRenderStates");const Cf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bf=`uniform sampler2D shadow_pass;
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
}`;function Pf(e,n,t){let i=new qn;const l=new lt,s=new lt,m=new ft,d=new Mr({depthPacking:Tr}),L=new xr,T={},D=t.maxTextureSize,S={[kt]:mt,[mt]:kt,[Tt]:Tt},E=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Cf,fragmentShader:bf}),A=E.clone();A.defines.HORIZONTAL_PASS=1;const B=new Hn;B.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new At(B,E),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kn;let a=this.type;this.render=function(b,N,z){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;const h=e.getRenderTarget(),u=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),G=e.state;G.setBlending(Lt),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const K=a!==Mt&&this.type===Mt,Y=a===Mt&&this.type!==Mt;for(let Z=0,X=b.length;Z<X;Z++){const ie=b[Z],V=ie.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;l.copy(V.mapSize);const ge=V.getFrameExtents();if(l.multiply(ge),s.copy(V.mapSize),(l.x>D||l.y>D)&&(l.x>D&&(s.x=Math.floor(D/ge.x),l.x=s.x*ge.x,V.mapSize.x=s.x),l.y>D&&(s.y=Math.floor(D/ge.y),l.y=s.y*ge.y,V.mapSize.y=s.y)),V.map===null||K===!0||Y===!0){const Ie=this.type!==Mt?{minFilter:zt,magFilter:zt}:{};V.map!==null&&V.map.dispose(),V.map=new It(l.x,l.y,Ie),V.map.texture.name=ie.name+".shadowMap",V.camera.updateProjectionMatrix()}e.setRenderTarget(V.map),e.clear();const xe=V.getViewportCount();for(let Ie=0;Ie<xe;Ie++){const Ge=V.getViewport(Ie);m.set(s.x*Ge.x,s.y*Ge.y,s.x*Ge.z,s.y*Ge.w),G.viewport(m),V.updateMatrices(ie,Ie),i=V.getFrustum(),v(N,z,V.camera,ie,this.type)}V.isPointLightShadow!==!0&&this.type===Mt&&U(V,z),V.needsUpdate=!1}a=this.type,f.needsUpdate=!1,e.setRenderTarget(h,u,C)};function U(b,N){const z=n.update(w);E.defines.VSM_SAMPLES!==b.blurSamples&&(E.defines.VSM_SAMPLES=b.blurSamples,A.defines.VSM_SAMPLES=b.blurSamples,E.needsUpdate=!0,A.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new It(l.x,l.y)),E.uniforms.shadow_pass.value=b.map.texture,E.uniforms.resolution.value=b.mapSize,E.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(N,null,z,E,w,null),A.uniforms.shadow_pass.value=b.mapPass.texture,A.uniforms.resolution.value=b.mapSize,A.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(N,null,z,A,w,null)}r(U,"VSMPass");function R(b,N,z,h){let u=null;const C=z.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)u=C;else if(u=z.isPointLight===!0?L:d,e.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const G=u.uuid,K=N.uuid;let Y=T[G];Y===void 0&&(Y={},T[G]=Y);let Z=Y[K];Z===void 0&&(Z=u.clone(),Y[K]=Z,N.addEventListener("dispose",F)),u=Z}if(u.visible=N.visible,u.wireframe=N.wireframe,h===Mt?u.side=N.shadowSide!==null?N.shadowSide:N.side:u.side=N.shadowSide!==null?N.shadowSide:S[N.side],u.alphaMap=N.alphaMap,u.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,u.map=N.map,u.clipShadows=N.clipShadows,u.clippingPlanes=N.clippingPlanes,u.clipIntersection=N.clipIntersection,u.displacementMap=N.displacementMap,u.displacementScale=N.displacementScale,u.displacementBias=N.displacementBias,u.wireframeLinewidth=N.wireframeLinewidth,u.linewidth=N.linewidth,z.isPointLight===!0&&u.isMeshDistanceMaterial===!0){const G=e.properties.get(u);G.light=z}return u}r(R,"getDepthMaterial");function v(b,N,z,h,u){if(b.visible===!1)return;if(b.layers.test(N.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&u===Mt)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,b.matrixWorld);const K=n.update(b),Y=b.material;if(Array.isArray(Y)){const Z=K.groups;for(let X=0,ie=Z.length;X<ie;X++){const V=Z[X],ge=Y[V.materialIndex];if(ge&&ge.visible){const xe=R(b,ge,h,u);b.onBeforeShadow(e,b,N,z,K,xe,V),e.renderBufferDirect(z,null,K,xe,b,V),b.onAfterShadow(e,b,N,z,K,xe,V)}}}else if(Y.visible){const Z=R(b,Y,h,u);b.onBeforeShadow(e,b,N,z,K,Z,null),e.renderBufferDirect(z,null,K,Z,b,null),b.onAfterShadow(e,b,N,z,K,Z,null)}}const G=b.children;for(let K=0,Y=G.length;K<Y;K++)v(G[K],N,z,h,u)}r(v,"renderObject");function F(b){b.target.removeEventListener("dispose",F);for(const z in T){const h=T[z],u=b.target.uuid;u in h&&(h[u].dispose(),delete h[u])}}r(F,"onMaterialDispose")}r(Pf,"WebGLShadowMap");const Lf={[Mn]:En,[Sn]:_n,[gn]:mn,[on]:vn,[En]:Mn,[_n]:Sn,[mn]:gn,[vn]:on};function Uf(e,n){function t(){let g=!1;const ee=new ft;let ne=null;const le=new ft(0,0,0,0);return{setMask:r(function(Q){ne!==Q&&!g&&(e.colorMask(Q,Q,Q,Q),ne=Q)},"setMask"),setLocked:r(function(Q){g=Q},"setLocked"),setClear:r(function(Q,W,ue,Le,Xe){Xe===!0&&(Q*=Le,W*=Le,ue*=Le),ee.set(Q,W,ue,Le),le.equals(ee)===!1&&(e.clearColor(Q,W,ue,Le),le.copy(ee))},"setClear"),reset:r(function(){g=!1,ne=null,le.set(-1,0,0,0)},"reset")}}r(t,"ColorBuffer");function i(){let g=!1,ee=!1,ne=null,le=null,Q=null;return{setReversed:r(function(W){if(ee!==W){const ue=n.get("EXT_clip_control");W?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),ee=W;const Le=Q;Q=null,this.setClear(Le)}},"setReversed"),getReversed:r(function(){return ee},"getReversed"),setTest:r(function(W){W?$(e.DEPTH_TEST):fe(e.DEPTH_TEST)},"setTest"),setMask:r(function(W){ne!==W&&!g&&(e.depthMask(W),ne=W)},"setMask"),setFunc:r(function(W){if(ee&&(W=Lf[W]),le!==W){switch(W){case Mn:e.depthFunc(e.NEVER);break;case En:e.depthFunc(e.ALWAYS);break;case Sn:e.depthFunc(e.LESS);break;case on:e.depthFunc(e.LEQUAL);break;case gn:e.depthFunc(e.EQUAL);break;case vn:e.depthFunc(e.GEQUAL);break;case _n:e.depthFunc(e.GREATER);break;case mn:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=W}},"setFunc"),setLocked:r(function(W){g=W},"setLocked"),setClear:r(function(W){Q!==W&&(ee&&(W=1-W),e.clearDepth(W),Q=W)},"setClear"),reset:r(function(){g=!1,ne=null,le=null,Q=null,ee=!1},"reset")}}r(i,"DepthBuffer");function l(){let g=!1,ee=null,ne=null,le=null,Q=null,W=null,ue=null,Le=null,Xe=null;return{setTest:r(function(He){g||(He?$(e.STENCIL_TEST):fe(e.STENCIL_TEST))},"setTest"),setMask:r(function(He){ee!==He&&!g&&(e.stencilMask(He),ee=He)},"setMask"),setFunc:r(function(He,xt,St){(ne!==He||le!==xt||Q!==St)&&(e.stencilFunc(He,xt,St),ne=He,le=xt,Q=St)},"setFunc"),setOp:r(function(He,xt,St){(W!==He||ue!==xt||Le!==St)&&(e.stencilOp(He,xt,St),W=He,ue=xt,Le=St)},"setOp"),setLocked:r(function(He){g=He},"setLocked"),setClear:r(function(He){Xe!==He&&(e.clearStencil(He),Xe=He)},"setClear"),reset:r(function(){g=!1,ee=null,ne=null,le=null,Q=null,W=null,ue=null,Le=null,Xe=null},"reset")}}r(l,"StencilBuffer");const s=new t,m=new i,d=new l,L=new WeakMap,T=new WeakMap;let D={},S={},E=new WeakMap,A=[],B=null,w=!1,f=null,a=null,U=null,R=null,v=null,F=null,b=null,N=new qe(0,0,0),z=0,h=!1,u=null,C=null,G=null,K=null,Y=null;const Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ie=0;const V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=ie>=1):V.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=ie>=2);let ge=null,xe={};const Ie=e.getParameter(e.SCISSOR_BOX),Ge=e.getParameter(e.VIEWPORT),tt=new ft().fromArray(Ie),je=new ft().fromArray(Ge);function We(g,ee,ne,le){const Q=new Uint8Array(4),W=e.createTexture();e.bindTexture(g,W),e.texParameteri(g,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(g,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ue=0;ue<ne;ue++)g===e.TEXTURE_3D||g===e.TEXTURE_2D_ARRAY?e.texImage3D(ee,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,Q):e.texImage2D(ee+ue,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Q);return W}r(We,"createTexture");const k={};k[e.TEXTURE_2D]=We(e.TEXTURE_2D,e.TEXTURE_2D,1),k[e.TEXTURE_CUBE_MAP]=We(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[e.TEXTURE_2D_ARRAY]=We(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),k[e.TEXTURE_3D]=We(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),m.setClear(1),d.setClear(0),$(e.DEPTH_TEST),m.setFunc(on),Ce(!1),pe($n),$(e.CULL_FACE),$e(Lt);function $(g){D[g]!==!0&&(e.enable(g),D[g]=!0)}r($,"enable");function fe(g){D[g]!==!1&&(e.disable(g),D[g]=!1)}r(fe,"disable");function Pe(g,ee){return S[g]!==ee?(e.bindFramebuffer(g,ee),S[g]=ee,g===e.DRAW_FRAMEBUFFER&&(S[e.FRAMEBUFFER]=ee),g===e.FRAMEBUFFER&&(S[e.DRAW_FRAMEBUFFER]=ee),!0):!1}r(Pe,"bindFramebuffer");function Ee(g,ee){let ne=A,le=!1;if(g){ne=E.get(ee),ne===void 0&&(ne=[],E.set(ee,ne));const Q=g.textures;if(ne.length!==Q.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let W=0,ue=Q.length;W<ue;W++)ne[W]=e.COLOR_ATTACHMENT0+W;ne.length=Q.length,le=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,le=!0);le&&e.drawBuffers(ne)}r(Ee,"drawBuffers");function Fe(g){return B!==g?(e.useProgram(g),B=g,!0):!1}r(Fe,"useProgram");const st={[Xt]:e.FUNC_ADD,[Rr]:e.FUNC_SUBTRACT,[Ar]:e.FUNC_REVERSE_SUBTRACT};st[zr]=e.MIN,st[Xr]=e.MAX;const _={[Hr]:e.ZERO,[Gr]:e.ONE,[Br]:e.SRC_COLOR,[Or]:e.SRC_ALPHA,[Fr]:e.SRC_ALPHA_SATURATE,[Nr]:e.DST_COLOR,[yr]:e.DST_ALPHA,[Ir]:e.ONE_MINUS_SRC_COLOR,[wr]:e.ONE_MINUS_SRC_ALPHA,[Dr]:e.ONE_MINUS_DST_COLOR,[Ur]:e.ONE_MINUS_DST_ALPHA,[Lr]:e.CONSTANT_COLOR,[Pr]:e.ONE_MINUS_CONSTANT_COLOR,[br]:e.CONSTANT_ALPHA,[Cr]:e.ONE_MINUS_CONSTANT_ALPHA};function $e(g,ee,ne,le,Q,W,ue,Le,Xe,He){if(g===Lt){w===!0&&(fe(e.BLEND),w=!1);return}if(w===!1&&($(e.BLEND),w=!0),g!==Wr){if(g!==f||He!==h){if((a!==Xt||v!==Xt)&&(e.blendEquation(e.FUNC_ADD),a=Xt,v=Xt),He)switch(g){case an:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Jn:e.blendFunc(e.ONE,e.ONE);break;case Qn:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Zn:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}else switch(g){case an:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Jn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Qn:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zn:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}U=null,R=null,F=null,b=null,N.set(0,0,0),z=0,f=g,h=He}return}Q=Q||ee,W=W||ne,ue=ue||le,(ee!==a||Q!==v)&&(e.blendEquationSeparate(st[ee],st[Q]),a=ee,v=Q),(ne!==U||le!==R||W!==F||ue!==b)&&(e.blendFuncSeparate(_[ne],_[le],_[W],_[ue]),U=ne,R=le,F=W,b=ue),(Le.equals(N)===!1||Xe!==z)&&(e.blendColor(Le.r,Le.g,Le.b,Xe),N.copy(Le),z=Xe),f=g,h=!1}r($e,"setBlending");function Ue(g,ee){g.side===Tt?fe(e.CULL_FACE):$(e.CULL_FACE);let ne=g.side===mt;ee&&(ne=!ne),Ce(ne),g.blending===an&&g.transparent===!1?$e(Lt):$e(g.blending,g.blendEquation,g.blendSrc,g.blendDst,g.blendEquationAlpha,g.blendSrcAlpha,g.blendDstAlpha,g.blendColor,g.blendAlpha,g.premultipliedAlpha),m.setFunc(g.depthFunc),m.setTest(g.depthTest),m.setMask(g.depthWrite),s.setMask(g.colorWrite);const le=g.stencilWrite;d.setTest(le),le&&(d.setMask(g.stencilWriteMask),d.setFunc(g.stencilFunc,g.stencilRef,g.stencilFuncMask),d.setOp(g.stencilFail,g.stencilZFail,g.stencilZPass)),he(g.polygonOffset,g.polygonOffsetFactor,g.polygonOffsetUnits),g.alphaToCoverage===!0?$(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}r(Ue,"setMaterial");function Ce(g){u!==g&&(g?e.frontFace(e.CW):e.frontFace(e.CCW),u=g)}r(Ce,"setFlipSided");function pe(g){g!==Vr?($(e.CULL_FACE),g!==C&&(g===$n?e.cullFace(e.BACK):g===kr?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):fe(e.CULL_FACE),C=g}r(pe,"setCullFace");function Ze(g){g!==G&&(X&&e.lineWidth(g),G=g)}r(Ze,"setLineWidth");function he(g,ee,ne){g?($(e.POLYGON_OFFSET_FILL),(K!==ee||Y!==ne)&&(e.polygonOffset(ee,ne),K=ee,Y=ne)):fe(e.POLYGON_OFFSET_FILL)}r(he,"setPolygonOffset");function ye(g){g?$(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}r(ye,"setScissorTest");function ot(g){g===void 0&&(g=e.TEXTURE0+Z-1),ge!==g&&(e.activeTexture(g),ge=g)}r(ot,"activeTexture");function nt(g,ee,ne){ne===void 0&&(ge===null?ne=e.TEXTURE0+Z-1:ne=ge);let le=xe[ne];le===void 0&&(le={type:void 0,texture:void 0},xe[ne]=le),(le.type!==g||le.texture!==ee)&&(ge!==ne&&(e.activeTexture(ne),ge=ne),e.bindTexture(g,ee||k[g]),le.type=g,le.texture=ee)}r(nt,"bindTexture");function p(){const g=xe[ge];g!==void 0&&g.type!==void 0&&(e.bindTexture(g.type,null),g.type=void 0,g.texture=void 0)}r(p,"unbindTexture");function o(){try{e.compressedTexImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}r(o,"compressedTexImage2D");function P(){try{e.compressedTexImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}r(P,"compressedTexImage3D");function H(){try{e.texSubImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}r(H,"texSubImage2D");function q(){try{e.texSubImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}r(q,"texSubImage3D");function O(){try{e.compressedTexSubImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}r(O,"compressedTexSubImage2D");function Se(){try{e.compressedTexSubImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}r(Se,"compressedTexSubImage3D");function te(){try{e.texStorage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}r(te,"texStorage2D");function me(){try{e.texStorage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}r(me,"texStorage3D");function _e(){try{e.texImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}r(_e,"texImage2D");function j(){try{e.texImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}r(j,"texImage3D");function se(g){tt.equals(g)===!1&&(e.scissor(g.x,g.y,g.z,g.w),tt.copy(g))}r(se,"scissor");function Re(g){je.equals(g)===!1&&(e.viewport(g.x,g.y,g.z,g.w),je.copy(g))}r(Re,"viewport");function ve(g,ee){let ne=T.get(ee);ne===void 0&&(ne=new WeakMap,T.set(ee,ne));let le=ne.get(g);le===void 0&&(le=e.getUniformBlockIndex(ee,g.name),ne.set(g,le))}r(ve,"updateUBOMapping");function ae(g,ee){const le=T.get(ee).get(g);L.get(ee)!==le&&(e.uniformBlockBinding(ee,le,g.__bindingPointIndex),L.set(ee,le))}r(ae,"uniformBlockBinding");function De(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),m.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),D={},ge=null,xe={},S={},E=new WeakMap,A=[],B=null,w=!1,f=null,a=null,U=null,R=null,v=null,F=null,b=null,N=new qe(0,0,0),z=0,h=!1,u=null,C=null,G=null,K=null,Y=null,tt.set(0,0,e.canvas.width,e.canvas.height),je.set(0,0,e.canvas.width,e.canvas.height),s.reset(),m.reset(),d.reset()}return r(De,"reset"),{buffers:{color:s,depth:m,stencil:d},enable:$,disable:fe,bindFramebuffer:Pe,drawBuffers:Ee,useProgram:Fe,setBlending:$e,setMaterial:Ue,setFlipSided:Ce,setCullFace:pe,setLineWidth:Ze,setPolygonOffset:he,setScissorTest:ye,activeTexture:ot,bindTexture:nt,unbindTexture:p,compressedTexImage2D:o,compressedTexImage3D:P,texImage2D:_e,texImage3D:j,updateUBOMapping:ve,uniformBlockBinding:ae,texStorage2D:te,texStorage3D:me,texSubImage2D:H,texSubImage3D:q,compressedTexSubImage2D:O,compressedTexSubImage3D:Se,scissor:se,viewport:Re,reset:De}}r(Uf,"WebGLState");function Df(e,n,t,i,l,s,m){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,L=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),T=new lt,D=new WeakMap;let S;const E=new WeakMap;let A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function B(p,o){return A?new OffscreenCanvas(p,o):eo("canvas")}r(B,"createCanvas");function w(p,o,P){let H=1;const q=nt(p);if((q.width>P||q.height>P)&&(H=P/Math.max(q.width,q.height)),H<1)if(typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&p instanceof ImageBitmap||typeof VideoFrame<"u"&&p instanceof VideoFrame){const O=Math.floor(H*q.width),Se=Math.floor(H*q.height);S===void 0&&(S=B(O,Se));const te=o?B(O,Se):S;return te.width=O,te.height=Se,te.getContext("2d").drawImage(p,0,0,O,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+O+"x"+Se+")."),te}else return"data"in p&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),p;return p}r(w,"resizeImage");function f(p){return p.generateMipmaps}r(f,"textureNeedsGenerateMipmaps");function a(p){e.generateMipmap(p)}r(a,"generateMipmap");function U(p){return p.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:p.isWebGL3DRenderTarget?e.TEXTURE_3D:p.isWebGLArrayRenderTarget||p.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}r(U,"getTargetType");function R(p,o,P,H,q=!1){if(p!==null){if(e[p]!==void 0)return e[p];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+p+"'")}let O=o;if(o===e.RED&&(P===e.FLOAT&&(O=e.R32F),P===e.HALF_FLOAT&&(O=e.R16F),P===e.UNSIGNED_BYTE&&(O=e.R8)),o===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(O=e.R8UI),P===e.UNSIGNED_SHORT&&(O=e.R16UI),P===e.UNSIGNED_INT&&(O=e.R32UI),P===e.BYTE&&(O=e.R8I),P===e.SHORT&&(O=e.R16I),P===e.INT&&(O=e.R32I)),o===e.RG&&(P===e.FLOAT&&(O=e.RG32F),P===e.HALF_FLOAT&&(O=e.RG16F),P===e.UNSIGNED_BYTE&&(O=e.RG8)),o===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(O=e.RG8UI),P===e.UNSIGNED_SHORT&&(O=e.RG16UI),P===e.UNSIGNED_INT&&(O=e.RG32UI),P===e.BYTE&&(O=e.RG8I),P===e.SHORT&&(O=e.RG16I),P===e.INT&&(O=e.RG32I)),o===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(O=e.RGB8UI),P===e.UNSIGNED_SHORT&&(O=e.RGB16UI),P===e.UNSIGNED_INT&&(O=e.RGB32UI),P===e.BYTE&&(O=e.RGB8I),P===e.SHORT&&(O=e.RGB16I),P===e.INT&&(O=e.RGB32I)),o===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(O=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(O=e.RGBA16UI),P===e.UNSIGNED_INT&&(O=e.RGBA32UI),P===e.BYTE&&(O=e.RGBA8I),P===e.SHORT&&(O=e.RGBA16I),P===e.INT&&(O=e.RGBA32I)),o===e.RGB&&(P===e.UNSIGNED_INT_5_9_9_9_REV&&(O=e.RGB9_E5),P===e.UNSIGNED_INT_10F_11F_11F_REV&&(O=e.R11F_G11F_B10F)),o===e.RGBA){const Se=q?Yn:it.getTransfer(H);P===e.FLOAT&&(O=e.RGBA32F),P===e.HALF_FLOAT&&(O=e.RGBA16F),P===e.UNSIGNED_BYTE&&(O=Se===Ke?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT_4_4_4_4&&(O=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(O=e.RGB5_A1)}return(O===e.R16F||O===e.R32F||O===e.RG16F||O===e.RG32F||O===e.RGBA16F||O===e.RGBA32F)&&n.get("EXT_color_buffer_float"),O}r(R,"getInternalFormat");function v(p,o){let P;return p?o===null||o===Yt||o===qt?P=e.DEPTH24_STENCIL8:o===Pt?P=e.DEPTH32F_STENCIL8:o===ln&&(P=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):o===null||o===Yt||o===qt?P=e.DEPTH_COMPONENT24:o===Pt?P=e.DEPTH_COMPONENT32F:o===ln&&(P=e.DEPTH_COMPONENT16),P}r(v,"getInternalDepthFormat");function F(p,o){return f(p)===!0||p.isFramebufferTexture&&p.minFilter!==zt&&p.minFilter!==yt?Math.log2(Math.max(o.width,o.height))+1:p.mipmaps!==void 0&&p.mipmaps.length>0?p.mipmaps.length:p.isCompressedTexture&&Array.isArray(p.image)?o.mipmaps.length:1}r(F,"getMipLevels");function b(p){const o=p.target;o.removeEventListener("dispose",b),z(o),o.isVideoTexture&&D.delete(o)}r(b,"onTextureDispose");function N(p){const o=p.target;o.removeEventListener("dispose",N),u(o)}r(N,"onRenderTargetDispose");function z(p){const o=i.get(p);if(o.__webglInit===void 0)return;const P=p.source,H=E.get(P);if(H){const q=H[o.__cacheKey];q.usedTimes--,q.usedTimes===0&&h(p),Object.keys(H).length===0&&E.delete(P)}i.remove(p)}r(z,"deallocateTexture");function h(p){const o=i.get(p);e.deleteTexture(o.__webglTexture);const P=p.source,H=E.get(P);delete H[o.__cacheKey],m.memory.textures--}r(h,"deleteTexture");function u(p){const o=i.get(p);if(p.depthTexture&&(p.depthTexture.dispose(),i.remove(p.depthTexture)),p.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(o.__webglFramebuffer[H]))for(let q=0;q<o.__webglFramebuffer[H].length;q++)e.deleteFramebuffer(o.__webglFramebuffer[H][q]);else e.deleteFramebuffer(o.__webglFramebuffer[H]);o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer[H])}else{if(Array.isArray(o.__webglFramebuffer))for(let H=0;H<o.__webglFramebuffer.length;H++)e.deleteFramebuffer(o.__webglFramebuffer[H]);else e.deleteFramebuffer(o.__webglFramebuffer);if(o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer),o.__webglMultisampledFramebuffer&&e.deleteFramebuffer(o.__webglMultisampledFramebuffer),o.__webglColorRenderbuffer)for(let H=0;H<o.__webglColorRenderbuffer.length;H++)o.__webglColorRenderbuffer[H]&&e.deleteRenderbuffer(o.__webglColorRenderbuffer[H]);o.__webglDepthRenderbuffer&&e.deleteRenderbuffer(o.__webglDepthRenderbuffer)}const P=p.textures;for(let H=0,q=P.length;H<q;H++){const O=i.get(P[H]);O.__webglTexture&&(e.deleteTexture(O.__webglTexture),m.memory.textures--),i.remove(P[H])}i.remove(p)}r(u,"deallocateRenderTarget");let C=0;function G(){C=0}r(G,"resetTextureUnits");function K(){const p=C;return p>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+p+" texture units while this GPU supports only "+l.maxTextures),C+=1,p}r(K,"allocateTextureUnit");function Y(p){const o=[];return o.push(p.wrapS),o.push(p.wrapT),o.push(p.wrapR||0),o.push(p.magFilter),o.push(p.minFilter),o.push(p.anisotropy),o.push(p.internalFormat),o.push(p.format),o.push(p.type),o.push(p.generateMipmaps),o.push(p.premultiplyAlpha),o.push(p.flipY),o.push(p.unpackAlignment),o.push(p.colorSpace),o.join()}r(Y,"getTextureCacheKey");function Z(p,o){const P=i.get(p);if(p.isVideoTexture&&ye(p),p.isRenderTargetTexture===!1&&p.isExternalTexture!==!0&&p.version>0&&P.__version!==p.version){const H=p.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(P,p,o);return}}else p.isExternalTexture&&(P.__webglTexture=p.sourceTexture?p.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+o)}r(Z,"setTexture2D");function X(p,o){const P=i.get(p);if(p.isRenderTargetTexture===!1&&p.version>0&&P.__version!==p.version){k(P,p,o);return}t.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+o)}r(X,"setTexture2DArray");function ie(p,o){const P=i.get(p);if(p.isRenderTargetTexture===!1&&p.version>0&&P.__version!==p.version){k(P,p,o);return}t.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+o)}r(ie,"setTexture3D");function V(p,o){const P=i.get(p);if(p.version>0&&P.__version!==p.version){$(P,p,o);return}t.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+o)}r(V,"setTextureCube");const ge={[qr]:e.REPEAT,[Yr]:e.CLAMP_TO_EDGE,[Kr]:e.MIRRORED_REPEAT},xe={[zt]:e.NEAREST,[$r]:e.NEAREST_MIPMAP_NEAREST,[sn]:e.NEAREST_MIPMAP_LINEAR,[yt]:e.LINEAR,[Tn]:e.LINEAR_MIPMAP_NEAREST,[Kt]:e.LINEAR_MIPMAP_LINEAR},Ie={[na]:e.NEVER,[ta]:e.ALWAYS,[ea]:e.LESS,[Wn]:e.LEQUAL,[jr]:e.EQUAL,[Jr]:e.GEQUAL,[Qr]:e.GREATER,[Zr]:e.NOTEQUAL};function Ge(p,o){if(o.type===Pt&&n.has("OES_texture_float_linear")===!1&&(o.magFilter===yt||o.magFilter===Tn||o.magFilter===sn||o.magFilter===Kt||o.minFilter===yt||o.minFilter===Tn||o.minFilter===sn||o.minFilter===Kt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(p,e.TEXTURE_WRAP_S,ge[o.wrapS]),e.texParameteri(p,e.TEXTURE_WRAP_T,ge[o.wrapT]),(p===e.TEXTURE_3D||p===e.TEXTURE_2D_ARRAY)&&e.texParameteri(p,e.TEXTURE_WRAP_R,ge[o.wrapR]),e.texParameteri(p,e.TEXTURE_MAG_FILTER,xe[o.magFilter]),e.texParameteri(p,e.TEXTURE_MIN_FILTER,xe[o.minFilter]),o.compareFunction&&(e.texParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(p,e.TEXTURE_COMPARE_FUNC,Ie[o.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(o.magFilter===zt||o.minFilter!==sn&&o.minFilter!==Kt||o.type===Pt&&n.has("OES_texture_float_linear")===!1)return;if(o.anisotropy>1||i.get(o).__currentAnisotropy){const P=n.get("EXT_texture_filter_anisotropic");e.texParameterf(p,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,l.getMaxAnisotropy())),i.get(o).__currentAnisotropy=o.anisotropy}}}r(Ge,"setTextureParameters");function tt(p,o){let P=!1;p.__webglInit===void 0&&(p.__webglInit=!0,o.addEventListener("dispose",b));const H=o.source;let q=E.get(H);q===void 0&&(q={},E.set(H,q));const O=Y(o);if(O!==p.__cacheKey){q[O]===void 0&&(q[O]={texture:e.createTexture(),usedTimes:0},m.memory.textures++,P=!0),q[O].usedTimes++;const Se=q[p.__cacheKey];Se!==void 0&&(q[p.__cacheKey].usedTimes--,Se.usedTimes===0&&h(o)),p.__cacheKey=O,p.__webglTexture=q[O].texture}return P}r(tt,"initTexture");function je(p,o,P){return Math.floor(Math.floor(p/P)/o)}r(je,"getRow");function We(p,o,P,H){const O=p.updateRanges;if(O.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,o.width,o.height,P,H,o.data);else{O.sort((j,se)=>j.start-se.start);let Se=0;for(let j=1;j<O.length;j++){const se=O[Se],Re=O[j],ve=se.start+se.count,ae=je(Re.start,o.width,4),De=je(se.start,o.width,4);Re.start<=ve+1&&ae===De&&je(Re.start+Re.count-1,o.width,4)===ae?se.count=Math.max(se.count,Re.start+Re.count-se.start):(++Se,O[Se]=Re)}O.length=Se+1;const te=e.getParameter(e.UNPACK_ROW_LENGTH),me=e.getParameter(e.UNPACK_SKIP_PIXELS),_e=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,o.width);for(let j=0,se=O.length;j<se;j++){const Re=O[j],ve=Math.floor(Re.start/4),ae=Math.ceil(Re.count/4),De=ve%o.width,g=Math.floor(ve/o.width),ee=ae,ne=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,De),e.pixelStorei(e.UNPACK_SKIP_ROWS,g),t.texSubImage2D(e.TEXTURE_2D,0,De,g,ee,ne,P,H,o.data)}p.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,te),e.pixelStorei(e.UNPACK_SKIP_PIXELS,me),e.pixelStorei(e.UNPACK_SKIP_ROWS,_e)}}r(We,"updateTexture");function k(p,o,P){let H=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(H=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(H=e.TEXTURE_3D);const q=tt(p,o),O=o.source;t.bindTexture(H,p.__webglTexture,e.TEXTURE0+P);const Se=i.get(O);if(O.version!==Se.__version||q===!0){t.activeTexture(e.TEXTURE0+P);const te=it.getPrimaries(it.workingColorSpace),me=o.colorSpace===Nt?null:it.getPrimaries(o.colorSpace),_e=o.colorSpace===Nt||te===me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let j=w(o.image,!1,l.maxTextureSize);j=ot(o,j);const se=s.convert(o.format,o.colorSpace),Re=s.convert(o.type);let ve=R(o.internalFormat,se,Re,o.colorSpace,o.isVideoTexture);Ge(H,o);let ae;const De=o.mipmaps,g=o.isVideoTexture!==!0,ee=Se.__version===void 0||q===!0,ne=O.dataReady,le=F(o,j);if(o.isDepthTexture)ve=v(o.format===cn,o.type),ee&&(g?t.texStorage2D(e.TEXTURE_2D,1,ve,j.width,j.height):t.texImage2D(e.TEXTURE_2D,0,ve,j.width,j.height,0,se,Re,null));else if(o.isDataTexture)if(De.length>0){g&&ee&&t.texStorage2D(e.TEXTURE_2D,le,ve,De[0].width,De[0].height);for(let Q=0,W=De.length;Q<W;Q++)ae=De[Q],g?ne&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,ae.width,ae.height,se,Re,ae.data):t.texImage2D(e.TEXTURE_2D,Q,ve,ae.width,ae.height,0,se,Re,ae.data);o.generateMipmaps=!1}else g?(ee&&t.texStorage2D(e.TEXTURE_2D,le,ve,j.width,j.height),ne&&We(o,j,se,Re)):t.texImage2D(e.TEXTURE_2D,0,ve,j.width,j.height,0,se,Re,j.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){g&&ee&&t.texStorage3D(e.TEXTURE_2D_ARRAY,le,ve,De[0].width,De[0].height,j.depth);for(let Q=0,W=De.length;Q<W;Q++)if(ae=De[Q],o.format!==Et)if(se!==null)if(g){if(ne)if(o.layerUpdates.size>0){const ue=ia(ae.width,ae.height,o.format,o.type);for(const Le of o.layerUpdates){const Xe=ae.data.subarray(Le*ue/ae.data.BYTES_PER_ELEMENT,(Le+1)*ue/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,Le,ae.width,ae.height,1,se,Xe)}o.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,ae.width,ae.height,j.depth,se,ae.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,ve,ae.width,ae.height,j.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else g?ne&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,ae.width,ae.height,j.depth,se,Re,ae.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Q,ve,ae.width,ae.height,j.depth,0,se,Re,ae.data)}else{g&&ee&&t.texStorage2D(e.TEXTURE_2D,le,ve,De[0].width,De[0].height);for(let Q=0,W=De.length;Q<W;Q++)ae=De[Q],o.format!==Et?se!==null?g?ne&&t.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,ae.width,ae.height,se,ae.data):t.compressedTexImage2D(e.TEXTURE_2D,Q,ve,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):g?ne&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,ae.width,ae.height,se,Re,ae.data):t.texImage2D(e.TEXTURE_2D,Q,ve,ae.width,ae.height,0,se,Re,ae.data)}else if(o.isDataArrayTexture)if(g){if(ee&&t.texStorage3D(e.TEXTURE_2D_ARRAY,le,ve,j.width,j.height,j.depth),ne)if(o.layerUpdates.size>0){const Q=ia(j.width,j.height,o.format,o.type);for(const W of o.layerUpdates){const ue=j.data.subarray(W*Q/j.data.BYTES_PER_ELEMENT,(W+1)*Q/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,W,j.width,j.height,1,se,Re,ue)}o.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,se,Re,j.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ve,j.width,j.height,j.depth,0,se,Re,j.data);else if(o.isData3DTexture)g?(ee&&t.texStorage3D(e.TEXTURE_3D,le,ve,j.width,j.height,j.depth),ne&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,se,Re,j.data)):t.texImage3D(e.TEXTURE_3D,0,ve,j.width,j.height,j.depth,0,se,Re,j.data);else if(o.isFramebufferTexture){if(ee)if(g)t.texStorage2D(e.TEXTURE_2D,le,ve,j.width,j.height);else{let Q=j.width,W=j.height;for(let ue=0;ue<le;ue++)t.texImage2D(e.TEXTURE_2D,ue,ve,Q,W,0,se,Re,null),Q>>=1,W>>=1}}else if(De.length>0){if(g&&ee){const Q=nt(De[0]);t.texStorage2D(e.TEXTURE_2D,le,ve,Q.width,Q.height)}for(let Q=0,W=De.length;Q<W;Q++)ae=De[Q],g?ne&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,se,Re,ae):t.texImage2D(e.TEXTURE_2D,Q,ve,se,Re,ae);o.generateMipmaps=!1}else if(g){if(ee){const Q=nt(j);t.texStorage2D(e.TEXTURE_2D,le,ve,Q.width,Q.height)}ne&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,se,Re,j)}else t.texImage2D(e.TEXTURE_2D,0,ve,se,Re,j);f(o)&&a(H),Se.__version=O.version,o.onUpdate&&o.onUpdate(o)}p.__version=o.version}r(k,"uploadTexture");function $(p,o,P){if(o.image.length!==6)return;const H=tt(p,o),q=o.source;t.bindTexture(e.TEXTURE_CUBE_MAP,p.__webglTexture,e.TEXTURE0+P);const O=i.get(q);if(q.version!==O.__version||H===!0){t.activeTexture(e.TEXTURE0+P);const Se=it.getPrimaries(it.workingColorSpace),te=o.colorSpace===Nt?null:it.getPrimaries(o.colorSpace),me=o.colorSpace===Nt||Se===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const _e=o.isCompressedTexture||o.image[0].isCompressedTexture,j=o.image[0]&&o.image[0].isDataTexture,se=[];for(let W=0;W<6;W++)!_e&&!j?se[W]=w(o.image[W],!0,l.maxCubemapSize):se[W]=j?o.image[W].image:o.image[W],se[W]=ot(o,se[W]);const Re=se[0],ve=s.convert(o.format,o.colorSpace),ae=s.convert(o.type),De=R(o.internalFormat,ve,ae,o.colorSpace),g=o.isVideoTexture!==!0,ee=O.__version===void 0||H===!0,ne=q.dataReady;let le=F(o,Re);Ge(e.TEXTURE_CUBE_MAP,o);let Q;if(_e){g&&ee&&t.texStorage2D(e.TEXTURE_CUBE_MAP,le,De,Re.width,Re.height);for(let W=0;W<6;W++){Q=se[W].mipmaps;for(let ue=0;ue<Q.length;ue++){const Le=Q[ue];o.format!==Et?ve!==null?g?ne&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,ue,0,0,Le.width,Le.height,ve,Le.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,ue,De,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):g?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,ue,0,0,Le.width,Le.height,ve,ae,Le.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,ue,De,Le.width,Le.height,0,ve,ae,Le.data)}}}else{if(Q=o.mipmaps,g&&ee){Q.length>0&&le++;const W=nt(se[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,le,De,W.width,W.height)}for(let W=0;W<6;W++)if(j){g?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,se[W].width,se[W].height,ve,ae,se[W].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,De,se[W].width,se[W].height,0,ve,ae,se[W].data);for(let ue=0;ue<Q.length;ue++){const Xe=Q[ue].image[W].image;g?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,ue+1,0,0,Xe.width,Xe.height,ve,ae,Xe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,ue+1,De,Xe.width,Xe.height,0,ve,ae,Xe.data)}}else{g?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,ve,ae,se[W]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,De,ve,ae,se[W]);for(let ue=0;ue<Q.length;ue++){const Le=Q[ue];g?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,ue+1,0,0,ve,ae,Le.image[W]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,ue+1,De,ve,ae,Le.image[W])}}}f(o)&&a(e.TEXTURE_CUBE_MAP),O.__version=q.version,o.onUpdate&&o.onUpdate(o)}p.__version=o.version}r($,"uploadCubeTexture");function fe(p,o,P,H,q,O){const Se=s.convert(P.format,P.colorSpace),te=s.convert(P.type),me=R(P.internalFormat,Se,te,P.colorSpace),_e=i.get(o),j=i.get(P);if(j.__renderTarget=o,!_e.__hasExternalTextures){const se=Math.max(1,o.width>>O),Re=Math.max(1,o.height>>O);q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?t.texImage3D(q,O,me,se,Re,o.depth,0,Se,te,null):t.texImage2D(q,O,me,se,Re,0,Se,te,null)}t.bindFramebuffer(e.FRAMEBUFFER,p),he(o)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,H,q,j.__webglTexture,0,Ze(o)):(q===e.TEXTURE_2D||q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,H,q,j.__webglTexture,O),t.bindFramebuffer(e.FRAMEBUFFER,null)}r(fe,"setupFrameBufferTexture");function Pe(p,o,P){if(e.bindRenderbuffer(e.RENDERBUFFER,p),o.depthBuffer){const H=o.depthTexture,q=H&&H.isDepthTexture?H.type:null,O=v(o.stencilBuffer,q),Se=o.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=Ze(o);he(o)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te,O,o.width,o.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,te,O,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,O,o.width,o.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Se,e.RENDERBUFFER,p)}else{const H=o.textures;for(let q=0;q<H.length;q++){const O=H[q],Se=s.convert(O.format,O.colorSpace),te=s.convert(O.type),me=R(O.internalFormat,Se,te,O.colorSpace),_e=Ze(o);P&&he(o)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e,me,o.width,o.height):he(o)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e,me,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,me,o.width,o.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}r(Pe,"setupRenderBufferStorage");function Ee(p,o){if(o&&o.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,p),!(o.depthTexture&&o.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=i.get(o.depthTexture);H.__renderTarget=o,(!H.__webglTexture||o.depthTexture.image.width!==o.width||o.depthTexture.image.height!==o.height)&&(o.depthTexture.image.width=o.width,o.depthTexture.image.height=o.height,o.depthTexture.needsUpdate=!0),Z(o.depthTexture,0);const q=H.__webglTexture,O=Ze(o);if(o.depthTexture.format===xn)he(o)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,q,0,O):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,q,0);else if(o.depthTexture.format===cn)he(o)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,q,0,O):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}r(Ee,"setupDepthTexture");function Fe(p){const o=i.get(p),P=p.isWebGLCubeRenderTarget===!0;if(o.__boundDepthTexture!==p.depthTexture){const H=p.depthTexture;if(o.__depthDisposeCallback&&o.__depthDisposeCallback(),H){const q=r(()=>{delete o.__boundDepthTexture,delete o.__depthDisposeCallback,H.removeEventListener("dispose",q)},"disposeEvent");H.addEventListener("dispose",q),o.__depthDisposeCallback=q}o.__boundDepthTexture=H}if(p.depthTexture&&!o.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");const H=p.texture.mipmaps;H&&H.length>0?Ee(o.__webglFramebuffer[0],p):Ee(o.__webglFramebuffer,p)}else if(P){o.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[H]),o.__webglDepthbuffer[H]===void 0)o.__webglDepthbuffer[H]=e.createRenderbuffer(),Pe(o.__webglDepthbuffer[H],p,!1);else{const q=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,O=o.__webglDepthbuffer[H];e.bindRenderbuffer(e.RENDERBUFFER,O),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,O)}}else{const H=p.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer),o.__webglDepthbuffer===void 0)o.__webglDepthbuffer=e.createRenderbuffer(),Pe(o.__webglDepthbuffer,p,!1);else{const q=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,O=o.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,O),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,O)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}r(Fe,"setupDepthRenderbuffer");function st(p,o,P){const H=i.get(p);o!==void 0&&fe(H.__webglFramebuffer,p,p.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&Fe(p)}r(st,"rebindTextures");function _(p){const o=p.texture,P=i.get(p),H=i.get(o);p.addEventListener("dispose",N);const q=p.textures,O=p.isWebGLCubeRenderTarget===!0,Se=q.length>1;if(Se||(H.__webglTexture===void 0&&(H.__webglTexture=e.createTexture()),H.__version=o.version,m.memory.textures++),O){P.__webglFramebuffer=[];for(let te=0;te<6;te++)if(o.mipmaps&&o.mipmaps.length>0){P.__webglFramebuffer[te]=[];for(let me=0;me<o.mipmaps.length;me++)P.__webglFramebuffer[te][me]=e.createFramebuffer()}else P.__webglFramebuffer[te]=e.createFramebuffer()}else{if(o.mipmaps&&o.mipmaps.length>0){P.__webglFramebuffer=[];for(let te=0;te<o.mipmaps.length;te++)P.__webglFramebuffer[te]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(Se)for(let te=0,me=q.length;te<me;te++){const _e=i.get(q[te]);_e.__webglTexture===void 0&&(_e.__webglTexture=e.createTexture(),m.memory.textures++)}if(p.samples>0&&he(p)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let te=0;te<q.length;te++){const me=q[te];P.__webglColorRenderbuffer[te]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[te]);const _e=s.convert(me.format,me.colorSpace),j=s.convert(me.type),se=R(me.internalFormat,_e,j,me.colorSpace,p.isXRRenderTarget===!0),Re=Ze(p);e.renderbufferStorageMultisample(e.RENDERBUFFER,Re,se,p.width,p.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,P.__webglColorRenderbuffer[te])}e.bindRenderbuffer(e.RENDERBUFFER,null),p.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),Pe(P.__webglDepthRenderbuffer,p,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(O){t.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture),Ge(e.TEXTURE_CUBE_MAP,o);for(let te=0;te<6;te++)if(o.mipmaps&&o.mipmaps.length>0)for(let me=0;me<o.mipmaps.length;me++)fe(P.__webglFramebuffer[te][me],p,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,me);else fe(P.__webglFramebuffer[te],p,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);f(o)&&a(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let te=0,me=q.length;te<me;te++){const _e=q[te],j=i.get(_e);let se=e.TEXTURE_2D;(p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(se=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(se,j.__webglTexture),Ge(se,_e),fe(P.__webglFramebuffer,p,_e,e.COLOR_ATTACHMENT0+te,se,0),f(_e)&&a(se)}t.unbindTexture()}else{let te=e.TEXTURE_2D;if((p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(te=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(te,H.__webglTexture),Ge(te,o),o.mipmaps&&o.mipmaps.length>0)for(let me=0;me<o.mipmaps.length;me++)fe(P.__webglFramebuffer[me],p,o,e.COLOR_ATTACHMENT0,te,me);else fe(P.__webglFramebuffer,p,o,e.COLOR_ATTACHMENT0,te,0);f(o)&&a(te),t.unbindTexture()}p.depthBuffer&&Fe(p)}r(_,"setupRenderTarget");function $e(p){const o=p.textures;for(let P=0,H=o.length;P<H;P++){const q=o[P];if(f(q)){const O=U(p),Se=i.get(q).__webglTexture;t.bindTexture(O,Se),a(O),t.unbindTexture()}}}r($e,"updateRenderTargetMipmap");const Ue=[],Ce=[];function pe(p){if(p.samples>0){if(he(p)===!1){const o=p.textures,P=p.width,H=p.height;let q=e.COLOR_BUFFER_BIT;const O=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=i.get(p),te=o.length>1;if(te)for(let _e=0;_e<o.length;_e++)t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);const me=p.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let _e=0;_e<o.length;_e++){if(p.resolveDepthBuffer&&(p.depthBuffer&&(q|=e.DEPTH_BUFFER_BIT),p.stencilBuffer&&p.resolveStencilBuffer&&(q|=e.STENCIL_BUFFER_BIT)),te){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);const j=i.get(o[_e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,j,0)}e.blitFramebuffer(0,0,P,H,0,0,P,H,q,e.NEAREST),L===!0&&(Ue.length=0,Ce.length=0,Ue.push(e.COLOR_ATTACHMENT0+_e),p.depthBuffer&&p.resolveDepthBuffer===!1&&(Ue.push(O),Ce.push(O),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),te)for(let _e=0;_e<o.length;_e++){t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);const j=i.get(o[_e]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,j,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(p.depthBuffer&&p.resolveDepthBuffer===!1&&L){const o=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[o])}}}r(pe,"updateMultisampleRenderTarget");function Ze(p){return Math.min(l.maxSamples,p.samples)}r(Ze,"getRenderTargetSamples");function he(p){const o=i.get(p);return p.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&o.__useRenderToTexture!==!1}r(he,"useMultisampledRTT");function ye(p){const o=m.render.frame;D.get(p)!==o&&(D.set(p,o),p.update())}r(ye,"updateVideoTexture");function ot(p,o){const P=p.colorSpace,H=p.format,q=p.type;return p.isCompressedTexture===!0||p.isVideoTexture===!0||P!==rn&&P!==Nt&&(it.getTransfer(P)===Ke?(H!==Et||q!==bt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),o}r(ot,"verifyColorSpace");function nt(p){return typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement?(T.width=p.naturalWidth||p.width,T.height=p.naturalHeight||p.height):typeof VideoFrame<"u"&&p instanceof VideoFrame?(T.width=p.displayWidth,T.height=p.displayHeight):(T.width=p.width,T.height=p.height),T}r(nt,"getDimensions"),this.allocateTextureUnit=K,this.resetTextureUnits=G,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=ie,this.setTextureCube=V,this.rebindTextures=st,this.setupRenderTarget=_,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=he}r(Df,"WebGLTextures");function Xa(e,n){function t(i,l=Nt){let s;const m=it.getTransfer(l);if(i===bt)return e.UNSIGNED_BYTE;if(i===jn)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ei)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ra)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===aa)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===oa)return e.BYTE;if(i===sa)return e.SHORT;if(i===ln)return e.UNSIGNED_SHORT;if(i===Gn)return e.INT;if(i===Yt)return e.UNSIGNED_INT;if(i===Pt)return e.FLOAT;if(i===en)return e.HALF_FLOAT;if(i===ca)return e.ALPHA;if(i===la)return e.RGB;if(i===Et)return e.RGBA;if(i===xn)return e.DEPTH_COMPONENT;if(i===cn)return e.DEPTH_STENCIL;if(i===fa)return e.RED;if(i===ti)return e.RED_INTEGER;if(i===da)return e.RG;if(i===ni)return e.RG_INTEGER;if(i===ii)return e.RGBA_INTEGER;if(i===An||i===Rn||i===Cn||i===bn)if(m===Ke)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===An)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===An)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rn)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cn)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bn)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ri||i===ai||i===oi||i===si)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ri)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ai)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oi)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===si)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ci||i===li||i===fi)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ci||i===li)return m===Ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===fi)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===di||i===ui||i===pi||i===hi||i===mi||i===_i||i===vi||i===gi||i===Si||i===Ei||i===Mi||i===Ti||i===xi||i===Ai)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===di)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ui)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pi)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hi)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mi)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_i)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vi)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gi)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Si)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ei)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mi)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ti)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xi)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ai)return m===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ri||i===Ci||i===bi)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===Ri)return m===Ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ci)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bi)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pi||i===Li||i===Ui||i===Di)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===Pi)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Li)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ui)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Di)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qt?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return r(t,"convert"),{convert:t}}r(Xa,"WebGLUtils");const wf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,If=`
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

}`;class yf{static{r(this,"WebXRDepthSensing")}constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new wi(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Ct({vertexShader:wf,fragmentShader:If,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nf extends ua{static{r(this,"WebXRManager")}constructor(n,t){super();const i=this;let l=null,s=1,m=null,d="local-floor",L=1,T=null,D=null,S=null,E=null,A=null,B=null;const w=typeof XRWebGLBinding<"u",f=new yf,a={},U=t.getContextAttributes();let R=null,v=null;const F=[],b=[],N=new lt;let z=null;const h=new tn;h.viewport=new ft;const u=new tn;u.viewport=new ft;const C=[h,u],G=new pa;let K=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let $=F[k];return $===void 0&&($=new Pn,F[k]=$),$.getTargetRaySpace()},this.getControllerGrip=function(k){let $=F[k];return $===void 0&&($=new Pn,F[k]=$),$.getGripSpace()},this.getHand=function(k){let $=F[k];return $===void 0&&($=new Pn,F[k]=$),$.getHandSpace()};function Z(k){const $=b.indexOf(k.inputSource);if($===-1)return;const fe=F[$];fe!==void 0&&(fe.update(k.inputSource,k.frame,T||m),fe.dispatchEvent({type:k.type,data:k.inputSource}))}r(Z,"onSessionEvent");function X(){l.removeEventListener("select",Z),l.removeEventListener("selectstart",Z),l.removeEventListener("selectend",Z),l.removeEventListener("squeeze",Z),l.removeEventListener("squeezestart",Z),l.removeEventListener("squeezeend",Z),l.removeEventListener("end",X),l.removeEventListener("inputsourceschange",ie);for(let k=0;k<F.length;k++){const $=b[k];$!==null&&(b[k]=null,F[k].disconnect($))}K=null,Y=null,f.reset();for(const k in a)delete a[k];n.setRenderTarget(R),A=null,E=null,S=null,l=null,v=null,We.stop(),i.isPresenting=!1,n.setPixelRatio(z),n.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}r(X,"onSessionEnd"),this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){d=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return T||m},this.setReferenceSpace=function(k){T=k},this.getBaseLayer=function(){return E!==null?E:A},this.getBinding=function(){return S===null&&w&&(S=new XRWebGLBinding(l,t)),S},this.getFrame=function(){return B},this.getSession=function(){return l},this.setSession=async function(k){if(l=k,l!==null){if(R=n.getRenderTarget(),l.addEventListener("select",Z),l.addEventListener("selectstart",Z),l.addEventListener("selectend",Z),l.addEventListener("squeeze",Z),l.addEventListener("squeezestart",Z),l.addEventListener("squeezeend",Z),l.addEventListener("end",X),l.addEventListener("inputsourceschange",ie),U.xrCompatible!==!0&&await t.makeXRCompatible(),z=n.getPixelRatio(),n.getSize(N),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Pe=null,Ee=null;U.depth&&(Ee=U.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=U.stencil?cn:xn,Pe=U.stencil?qt:Yt);const Fe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};S=this.getBinding(),E=S.createProjectionLayer(Fe),l.updateRenderState({layers:[E]}),n.setPixelRatio(1),n.setSize(E.textureWidth,E.textureHeight,!1),v=new It(E.textureWidth,E.textureHeight,{format:Et,type:bt,depthTexture:new zn(E.textureWidth,E.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:U.stencil,colorSpace:n.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}else{const fe={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:s};A=new XRWebGLLayer(l,t,fe),l.updateRenderState({baseLayer:A}),n.setPixelRatio(1),n.setSize(A.framebufferWidth,A.framebufferHeight,!1),v=new It(A.framebufferWidth,A.framebufferHeight,{format:Et,type:bt,colorSpace:n.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(L),T=null,m=await l.requestReferenceSpace(d),We.setContext(l),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ie(k){for(let $=0;$<k.removed.length;$++){const fe=k.removed[$],Pe=b.indexOf(fe);Pe>=0&&(b[Pe]=null,F[Pe].disconnect(fe))}for(let $=0;$<k.added.length;$++){const fe=k.added[$];let Pe=b.indexOf(fe);if(Pe===-1){for(let Fe=0;Fe<F.length;Fe++)if(Fe>=b.length){b.push(fe),Pe=Fe;break}else if(b[Fe]===null){b[Fe]=fe,Pe=Fe;break}if(Pe===-1)break}const Ee=F[Pe];Ee&&Ee.connect(fe)}}r(ie,"onInputSourcesChange");const V=new ke,ge=new ke;function xe(k,$,fe){V.setFromMatrixPosition($.matrixWorld),ge.setFromMatrixPosition(fe.matrixWorld);const Pe=V.distanceTo(ge),Ee=$.projectionMatrix.elements,Fe=fe.projectionMatrix.elements,st=Ee[14]/(Ee[10]-1),_=Ee[14]/(Ee[10]+1),$e=(Ee[9]+1)/Ee[5],Ue=(Ee[9]-1)/Ee[5],Ce=(Ee[8]-1)/Ee[0],pe=(Fe[8]+1)/Fe[0],Ze=st*Ce,he=st*pe,ye=Pe/(-Ce+pe),ot=ye*-Ce;if($.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ot),k.translateZ(ye),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Ee[10]===-1)k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const nt=st+ye,p=_+ye,o=Ze-ot,P=he+(Pe-ot),H=$e*_/p*nt,q=Ue*_/p*nt;k.projectionMatrix.makePerspective(o,P,H,q,nt,p),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}r(xe,"setProjectionFromUnion");function Ie(k,$){$===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices($.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}r(Ie,"updateCamera"),this.updateCamera=function(k){if(l===null)return;let $=k.near,fe=k.far;f.texture!==null&&(f.depthNear>0&&($=f.depthNear),f.depthFar>0&&(fe=f.depthFar)),G.near=u.near=h.near=$,G.far=u.far=h.far=fe,(K!==G.near||Y!==G.far)&&(l.updateRenderState({depthNear:G.near,depthFar:G.far}),K=G.near,Y=G.far),G.layers.mask=k.layers.mask|6,h.layers.mask=G.layers.mask&3,u.layers.mask=G.layers.mask&5;const Pe=k.parent,Ee=G.cameras;Ie(G,Pe);for(let Fe=0;Fe<Ee.length;Fe++)Ie(Ee[Fe],Pe);Ee.length===2?xe(G,h,u):G.projectionMatrix.copy(h.projectionMatrix),Ge(k,G,Pe)};function Ge(k,$,fe){fe===null?k.matrix.copy($.matrixWorld):(k.matrix.copy(fe.matrixWorld),k.matrix.invert(),k.matrix.multiply($.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=to*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}r(Ge,"updateUserCamera"),this.getCamera=function(){return G},this.getFoveation=function(){if(!(E===null&&A===null))return L},this.setFoveation=function(k){L=k,E!==null&&(E.fixedFoveation=k),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=k)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(G)},this.getCameraTexture=function(k){return a[k]};let tt=null;function je(k,$){if(D=$.getViewerPose(T||m),B=$,D!==null){const fe=D.views;A!==null&&(n.setRenderTargetFramebuffer(v,A.framebuffer),n.setRenderTarget(v));let Pe=!1;fe.length!==G.cameras.length&&(G.cameras.length=0,Pe=!0);for(let _=0;_<fe.length;_++){const $e=fe[_];let Ue=null;if(A!==null)Ue=A.getViewport($e);else{const pe=S.getViewSubImage(E,$e);Ue=pe.viewport,_===0&&(n.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),n.setRenderTarget(v))}let Ce=C[_];Ce===void 0&&(Ce=new tn,Ce.layers.enable(_),Ce.viewport=new ft,C[_]=Ce),Ce.matrix.fromArray($e.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray($e.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),_===0&&(G.matrix.copy(Ce.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Pe===!0&&G.cameras.push(Ce)}const Ee=l.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&w){S=i.getBinding();const _=S.getDepthInformation(fe[0]);_&&_.isValid&&_.texture&&f.init(_,l.renderState)}if(Ee&&Ee.includes("camera-access")&&w){n.state.unbindTexture(),S=i.getBinding();for(let _=0;_<fe.length;_++){const $e=fe[_].camera;if($e){let Ue=a[$e];Ue||(Ue=new wi,a[$e]=Ue);const Ce=S.getCameraImage($e);Ue.sourceTexture=Ce}}}}for(let fe=0;fe<F.length;fe++){const Pe=b[fe],Ee=F[fe];Pe!==null&&Ee!==void 0&&Ee.update(Pe,$,T||m)}tt&&tt(k,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),B=null}r(je,"onAnimationFrame");const We=new va;We.setAnimationLoop(je),this.setAnimationLoop=function(k){tt=k},this.dispose=function(){}}}const Gt=new On,Ff=new Vt;function Of(e,n){function t(f,a){f.matrixAutoUpdate===!0&&f.updateMatrix(),a.value.copy(f.matrix)}r(t,"refreshTransformUniform");function i(f,a){a.color.getRGB(f.fogColor.value,Zi(e)),a.isFog?(f.fogNear.value=a.near,f.fogFar.value=a.far):a.isFogExp2&&(f.fogDensity.value=a.density)}r(i,"refreshFogUniforms");function l(f,a,U,R,v){a.isMeshBasicMaterial||a.isMeshLambertMaterial?s(f,a):a.isMeshToonMaterial?(s(f,a),S(f,a)):a.isMeshPhongMaterial?(s(f,a),D(f,a)):a.isMeshStandardMaterial?(s(f,a),E(f,a),a.isMeshPhysicalMaterial&&A(f,a,v)):a.isMeshMatcapMaterial?(s(f,a),B(f,a)):a.isMeshDepthMaterial?s(f,a):a.isMeshDistanceMaterial?(s(f,a),w(f,a)):a.isMeshNormalMaterial?s(f,a):a.isLineBasicMaterial?(m(f,a),a.isLineDashedMaterial&&d(f,a)):a.isPointsMaterial?L(f,a,U,R):a.isSpriteMaterial?T(f,a):a.isShadowMaterial?(f.color.value.copy(a.color),f.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}r(l,"refreshMaterialUniforms");function s(f,a){f.opacity.value=a.opacity,a.color&&f.diffuse.value.copy(a.color),a.emissive&&f.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(f.map.value=a.map,t(a.map,f.mapTransform)),a.alphaMap&&(f.alphaMap.value=a.alphaMap,t(a.alphaMap,f.alphaMapTransform)),a.bumpMap&&(f.bumpMap.value=a.bumpMap,t(a.bumpMap,f.bumpMapTransform),f.bumpScale.value=a.bumpScale,a.side===mt&&(f.bumpScale.value*=-1)),a.normalMap&&(f.normalMap.value=a.normalMap,t(a.normalMap,f.normalMapTransform),f.normalScale.value.copy(a.normalScale),a.side===mt&&f.normalScale.value.negate()),a.displacementMap&&(f.displacementMap.value=a.displacementMap,t(a.displacementMap,f.displacementMapTransform),f.displacementScale.value=a.displacementScale,f.displacementBias.value=a.displacementBias),a.emissiveMap&&(f.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,f.emissiveMapTransform)),a.specularMap&&(f.specularMap.value=a.specularMap,t(a.specularMap,f.specularMapTransform)),a.alphaTest>0&&(f.alphaTest.value=a.alphaTest);const U=n.get(a),R=U.envMap,v=U.envMapRotation;R&&(f.envMap.value=R,Gt.copy(v),Gt.x*=-1,Gt.y*=-1,Gt.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Gt.y*=-1,Gt.z*=-1),f.envMapRotation.value.setFromMatrix4(Ff.makeRotationFromEuler(Gt)),f.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=a.reflectivity,f.ior.value=a.ior,f.refractionRatio.value=a.refractionRatio),a.lightMap&&(f.lightMap.value=a.lightMap,f.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,f.lightMapTransform)),a.aoMap&&(f.aoMap.value=a.aoMap,f.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,f.aoMapTransform))}r(s,"refreshUniformsCommon");function m(f,a){f.diffuse.value.copy(a.color),f.opacity.value=a.opacity,a.map&&(f.map.value=a.map,t(a.map,f.mapTransform))}r(m,"refreshUniformsLine");function d(f,a){f.dashSize.value=a.dashSize,f.totalSize.value=a.dashSize+a.gapSize,f.scale.value=a.scale}r(d,"refreshUniformsDash");function L(f,a,U,R){f.diffuse.value.copy(a.color),f.opacity.value=a.opacity,f.size.value=a.size*U,f.scale.value=R*.5,a.map&&(f.map.value=a.map,t(a.map,f.uvTransform)),a.alphaMap&&(f.alphaMap.value=a.alphaMap,t(a.alphaMap,f.alphaMapTransform)),a.alphaTest>0&&(f.alphaTest.value=a.alphaTest)}r(L,"refreshUniformsPoints");function T(f,a){f.diffuse.value.copy(a.color),f.opacity.value=a.opacity,f.rotation.value=a.rotation,a.map&&(f.map.value=a.map,t(a.map,f.mapTransform)),a.alphaMap&&(f.alphaMap.value=a.alphaMap,t(a.alphaMap,f.alphaMapTransform)),a.alphaTest>0&&(f.alphaTest.value=a.alphaTest)}r(T,"refreshUniformsSprites");function D(f,a){f.specular.value.copy(a.specular),f.shininess.value=Math.max(a.shininess,1e-4)}r(D,"refreshUniformsPhong");function S(f,a){a.gradientMap&&(f.gradientMap.value=a.gradientMap)}r(S,"refreshUniformsToon");function E(f,a){f.metalness.value=a.metalness,a.metalnessMap&&(f.metalnessMap.value=a.metalnessMap,t(a.metalnessMap,f.metalnessMapTransform)),f.roughness.value=a.roughness,a.roughnessMap&&(f.roughnessMap.value=a.roughnessMap,t(a.roughnessMap,f.roughnessMapTransform)),a.envMap&&(f.envMapIntensity.value=a.envMapIntensity)}r(E,"refreshUniformsStandard");function A(f,a,U){f.ior.value=a.ior,a.sheen>0&&(f.sheenColor.value.copy(a.sheenColor).multiplyScalar(a.sheen),f.sheenRoughness.value=a.sheenRoughness,a.sheenColorMap&&(f.sheenColorMap.value=a.sheenColorMap,t(a.sheenColorMap,f.sheenColorMapTransform)),a.sheenRoughnessMap&&(f.sheenRoughnessMap.value=a.sheenRoughnessMap,t(a.sheenRoughnessMap,f.sheenRoughnessMapTransform))),a.clearcoat>0&&(f.clearcoat.value=a.clearcoat,f.clearcoatRoughness.value=a.clearcoatRoughness,a.clearcoatMap&&(f.clearcoatMap.value=a.clearcoatMap,t(a.clearcoatMap,f.clearcoatMapTransform)),a.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=a.clearcoatRoughnessMap,t(a.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),a.clearcoatNormalMap&&(f.clearcoatNormalMap.value=a.clearcoatNormalMap,t(a.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(a.clearcoatNormalScale),a.side===mt&&f.clearcoatNormalScale.value.negate())),a.dispersion>0&&(f.dispersion.value=a.dispersion),a.iridescence>0&&(f.iridescence.value=a.iridescence,f.iridescenceIOR.value=a.iridescenceIOR,f.iridescenceThicknessMinimum.value=a.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=a.iridescenceThicknessRange[1],a.iridescenceMap&&(f.iridescenceMap.value=a.iridescenceMap,t(a.iridescenceMap,f.iridescenceMapTransform)),a.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=a.iridescenceThicknessMap,t(a.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),a.transmission>0&&(f.transmission.value=a.transmission,f.transmissionSamplerMap.value=U.texture,f.transmissionSamplerSize.value.set(U.width,U.height),a.transmissionMap&&(f.transmissionMap.value=a.transmissionMap,t(a.transmissionMap,f.transmissionMapTransform)),f.thickness.value=a.thickness,a.thicknessMap&&(f.thicknessMap.value=a.thicknessMap,t(a.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=a.attenuationDistance,f.attenuationColor.value.copy(a.attenuationColor)),a.anisotropy>0&&(f.anisotropyVector.value.set(a.anisotropy*Math.cos(a.anisotropyRotation),a.anisotropy*Math.sin(a.anisotropyRotation)),a.anisotropyMap&&(f.anisotropyMap.value=a.anisotropyMap,t(a.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=a.specularIntensity,f.specularColor.value.copy(a.specularColor),a.specularColorMap&&(f.specularColorMap.value=a.specularColorMap,t(a.specularColorMap,f.specularColorMapTransform)),a.specularIntensityMap&&(f.specularIntensityMap.value=a.specularIntensityMap,t(a.specularIntensityMap,f.specularIntensityMapTransform))}r(A,"refreshUniformsPhysical");function B(f,a){a.matcap&&(f.matcap.value=a.matcap)}r(B,"refreshUniformsMatcap");function w(f,a){const U=n.get(a).light;f.referencePosition.value.setFromMatrixPosition(U.matrixWorld),f.nearDistance.value=U.shadow.camera.near,f.farDistance.value=U.shadow.camera.far}return r(w,"refreshUniformsDistance"),{refreshFogUniforms:i,refreshMaterialUniforms:l}}r(Of,"WebGLMaterials");function Bf(e,n,t,i){let l={},s={},m=[];const d=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function L(U,R){const v=R.program;i.uniformBlockBinding(U,v)}r(L,"bind");function T(U,R){let v=l[U.id];v===void 0&&(B(U),v=D(U),l[U.id]=v,U.addEventListener("dispose",f));const F=R.program;i.updateUBOMapping(U,F);const b=n.render.frame;s[U.id]!==b&&(E(U),s[U.id]=b)}r(T,"update");function D(U){const R=S();U.__bindingPointIndex=R;const v=e.createBuffer(),F=U.__size,b=U.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,F,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,R,v),v}r(D,"createBuffer");function S(){for(let U=0;U<d;U++)if(m.indexOf(U)===-1)return m.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}r(S,"allocateBindingPointIndex");function E(U){const R=l[U.id],v=U.uniforms,F=U.__cache;e.bindBuffer(e.UNIFORM_BUFFER,R);for(let b=0,N=v.length;b<N;b++){const z=Array.isArray(v[b])?v[b]:[v[b]];for(let h=0,u=z.length;h<u;h++){const C=z[h];if(A(C,b,h,F)===!0){const G=C.__offset,K=Array.isArray(C.value)?C.value:[C.value];let Y=0;for(let Z=0;Z<K.length;Z++){const X=K[Z],ie=w(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,e.bufferSubData(e.UNIFORM_BUFFER,G+Y,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,Y),Y+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,G,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}r(E,"updateBufferData");function A(U,R,v,F){const b=U.value,N=R+"_"+v;if(F[N]===void 0)return typeof b=="number"||typeof b=="boolean"?F[N]=b:F[N]=b.clone(),!0;{const z=F[N];if(typeof b=="number"||typeof b=="boolean"){if(z!==b)return F[N]=b,!0}else if(z.equals(b)===!1)return z.copy(b),!0}return!1}r(A,"hasUniformChanged");function B(U){const R=U.uniforms;let v=0;const F=16;for(let N=0,z=R.length;N<z;N++){const h=Array.isArray(R[N])?R[N]:[R[N]];for(let u=0,C=h.length;u<C;u++){const G=h[u],K=Array.isArray(G.value)?G.value:[G.value];for(let Y=0,Z=K.length;Y<Z;Y++){const X=K[Y],ie=w(X),V=v%F,ge=V%ie.boundary,xe=V+ge;v+=ge,xe!==0&&F-xe<ie.storage&&(v+=F-xe),G.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=ie.storage}}}const b=v%F;return b>0&&(v+=F-b),U.__size=v,U.__cache={},this}r(B,"prepareUniformsGroup");function w(U){const R={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(R.boundary=4,R.storage=4):U.isVector2?(R.boundary=8,R.storage=8):U.isVector3||U.isColor?(R.boundary=16,R.storage=12):U.isVector4?(R.boundary=16,R.storage=16):U.isMatrix3?(R.boundary=48,R.storage=48):U.isMatrix4?(R.boundary=64,R.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),R}r(w,"getUniformSize");function f(U){const R=U.target;R.removeEventListener("dispose",f);const v=m.indexOf(R.__bindingPointIndex);m.splice(v,1),e.deleteBuffer(l[R.id]),delete l[R.id],delete s[R.id]}r(f,"onUniformsGroupsDispose");function a(){for(const U in l)e.deleteBuffer(l[U]);m=[],l={},s={}}return r(a,"dispose"),{bind:L,update:T,dispose:a}}r(Bf,"WebGLUniformsGroups");class Gf{static{r(this,"WebGLRenderer")}constructor(n={}){const{canvas:t=ha(),context:i=null,depth:l=!0,stencil:s=!1,alpha:m=!1,antialias:d=!1,premultipliedAlpha:L=!0,preserveDrawingBuffer:T=!1,powerPreference:D="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:E=!1}=n;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=m;const B=new Uint32Array(4),w=new Int32Array(4);let f=null,a=null;const U=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let F=!1;this._outputColorSpace=ma;let b=0,N=0,z=null,h=-1,u=null;const C=new ft,G=new ft;let K=null;const Y=new qe(0);let Z=0,X=t.width,ie=t.height,V=1,ge=null,xe=null;const Ie=new ft(0,0,X,ie),Ge=new ft(0,0,X,ie);let tt=!1;const je=new qn;let We=!1,k=!1;const $=new Vt,fe=new ke,Pe=new ft,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function st(){return z===null?V:1}r(st,"getTargetPixelRatio");let _=i;function $e(c,M){return t.getContext(c,M)}r($e,"getContext");try{const c={alpha:!0,depth:l,stencil:s,antialias:d,premultipliedAlpha:L,preserveDrawingBuffer:T,powerPreference:D,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_a}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",Q,!1),_===null){const M="webgl2";if(_=$e(M,c),_===null)throw $e(M)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(c){throw console.error("THREE.WebGLRenderer: "+c.message),c}let Ue,Ce,pe,Ze,he,ye,ot,nt,p,o,P,H,q,O,Se,te,me,_e,j,se,Re,ve,ae,De;function g(){Ue=new $c(_),Ue.init(),ve=new Xa(_,Ue),Ce=new kc(_,Ue,n,ve),pe=new Uf(_,Ue),Ce.reversedDepthBuffer&&E&&pe.buffers.depth.setReversed(!0),Ze=new Jc(_),he=new vf,ye=new Df(_,Ue,pe,he,Ce,ve,Ze),ot=new zc(v),nt=new qc(v),p=new io(_),ae=new Hc(_,p),o=new Zc(_,p,Ze,ae),P=new el(_,o,p,Ze),j=new jc(_,Ce,ye),te=new Wc(he),H=new _f(v,ot,nt,Ue,Ce,ae,te),q=new Of(v,he),O=new Sf,Se=new Rf(Ue),_e=new Gc(v,ot,nt,pe,P,A,L),me=new Pf(v,P,Ce),De=new Bf(_,Ze,Ce,pe),se=new Vc(_,Ue,Ze),Re=new Qc(_,Ue,Ze),Ze.programs=H.programs,v.capabilities=Ce,v.extensions=Ue,v.properties=he,v.renderLists=O,v.shadowMap=me,v.state=pe,v.info=Ze}r(g,"initGLContext"),g();const ee=new Nf(v,_);this.xr=ee,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){const c=Ue.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){const c=Ue.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(c){c!==void 0&&(V=c,this.setSize(X,ie,!1))},this.getSize=function(c){return c.set(X,ie)},this.setSize=function(c,M,I=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=c,ie=M,t.width=Math.floor(c*V),t.height=Math.floor(M*V),I===!0&&(t.style.width=c+"px",t.style.height=M+"px"),this.setViewport(0,0,c,M)},this.getDrawingBufferSize=function(c){return c.set(X*V,ie*V).floor()},this.setDrawingBufferSize=function(c,M,I){X=c,ie=M,V=I,t.width=Math.floor(c*I),t.height=Math.floor(M*I),this.setViewport(0,0,c,M)},this.getCurrentViewport=function(c){return c.copy(C)},this.getViewport=function(c){return c.copy(Ie)},this.setViewport=function(c,M,I,y){c.isVector4?Ie.set(c.x,c.y,c.z,c.w):Ie.set(c,M,I,y),pe.viewport(C.copy(Ie).multiplyScalar(V).round())},this.getScissor=function(c){return c.copy(Ge)},this.setScissor=function(c,M,I,y){c.isVector4?Ge.set(c.x,c.y,c.z,c.w):Ge.set(c,M,I,y),pe.scissor(G.copy(Ge).multiplyScalar(V).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(c){pe.setScissorTest(tt=c)},this.setOpaqueSort=function(c){ge=c},this.setTransparentSort=function(c){xe=c},this.getClearColor=function(c){return c.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(c=!0,M=!0,I=!0){let y=0;if(c){let x=!1;if(z!==null){const J=z.texture.format;x=J===ii||J===ni||J===ti}if(x){const J=z.texture.type,oe=J===bt||J===Yt||J===ln||J===qt||J===jn||J===ei,de=_e.getClearColor(),ce=_e.getClearAlpha(),Ae=de.r,be=de.g,Me=de.b;oe?(B[0]=Ae,B[1]=be,B[2]=Me,B[3]=ce,_.clearBufferuiv(_.COLOR,0,B)):(w[0]=Ae,w[1]=be,w[2]=Me,w[3]=ce,_.clearBufferiv(_.COLOR,0,w))}else y|=_.COLOR_BUFFER_BIT}M&&(y|=_.DEPTH_BUFFER_BIT),I&&(y|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),_e.dispose(),O.dispose(),Se.dispose(),he.dispose(),ot.dispose(),nt.dispose(),P.dispose(),ae.dispose(),De.dispose(),H.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",St),ee.removeEventListener("sessionend",Wi),Ut.stop()};function ne(c){c.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}r(ne,"onContextLost");function le(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const c=Ze.autoReset,M=me.enabled,I=me.autoUpdate,y=me.needsUpdate,x=me.type;g(),Ze.autoReset=c,me.enabled=M,me.autoUpdate=I,me.needsUpdate=y,me.type=x}r(le,"onContextRestore");function Q(c){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}r(Q,"onContextCreationError");function W(c){const M=c.target;M.removeEventListener("dispose",W),ue(M)}r(W,"onMaterialDispose");function ue(c){Le(c),he.remove(c)}r(ue,"deallocateMaterial");function Le(c){const M=he.get(c).programs;M!==void 0&&(M.forEach(function(I){H.releaseProgram(I)}),c.isShaderMaterial&&H.releaseShaderCache(c))}r(Le,"releaseMaterialProgramReferences"),this.renderBufferDirect=function(c,M,I,y,x,J){M===null&&(M=Ee);const oe=x.isMesh&&x.matrixWorld.determinant()<0,de=Ka(c,M,I,y,x);pe.setMaterial(y,oe);let ce=I.index,Ae=1;if(y.wireframe===!0){if(ce=o.getWireframeAttribute(I),ce===void 0)return;Ae=2}const be=I.drawRange,Me=I.attributes.position;let Ne=be.start*Ae,Ve=(be.start+be.count)*Ae;J!==null&&(Ne=Math.max(Ne,J.start*Ae),Ve=Math.min(Ve,(J.start+J.count)*Ae)),ce!==null?(Ne=Math.max(Ne,0),Ve=Math.min(Ve,ce.count)):Me!=null&&(Ne=Math.max(Ne,0),Ve=Math.min(Ve,Me.count));const et=Ve-Ne;if(et<0||et===1/0)return;ae.setup(x,y,de,I,ce);let Ye,ze=se;if(ce!==null&&(Ye=p.get(ce),ze=Re,ze.setIndex(Ye)),x.isMesh)y.wireframe===!0?(pe.setLineWidth(y.wireframeLinewidth*st()),ze.setMode(_.LINES)):ze.setMode(_.TRIANGLES);else if(x.isLine){let Te=y.linewidth;Te===void 0&&(Te=1),pe.setLineWidth(Te*st()),x.isLineSegments?ze.setMode(_.LINES):x.isLineLoop?ze.setMode(_.LINE_LOOP):ze.setMode(_.LINE_STRIP)}else x.isPoints?ze.setMode(_.POINTS):x.isSprite&&ze.setMode(_.TRIANGLES);if(x.isBatchedMesh)if(x._multiDrawInstances!==null)Vn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ze.renderMultiDrawInstances(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount,x._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))ze.renderMultiDraw(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount);else{const Te=x._multiDrawStarts,Qe=x._multiDrawCounts,Be=x._multiDrawCount,pt=ce?p.get(ce).bytesPerElement:1,Ht=he.get(y).currentProgram.getUniforms();for(let ht=0;ht<Be;ht++)Ht.setValue(_,"_gl_DrawID",ht),ze.render(Te[ht]/pt,Qe[ht])}else if(x.isInstancedMesh)ze.renderInstances(Ne,et,x.count);else if(I.isInstancedBufferGeometry){const Te=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,Qe=Math.min(I.instanceCount,Te);ze.renderInstances(Ne,et,Qe)}else ze.render(Ne,et)};function Xe(c,M,I){c.transparent===!0&&c.side===Tt&&c.forceSinglePass===!1?(c.side=mt,c.needsUpdate=!0,un(c,M,I),c.side=kt,c.needsUpdate=!0,un(c,M,I),c.side=Tt):un(c,M,I)}r(Xe,"prepareMaterial"),this.compile=function(c,M,I=null){I===null&&(I=c),a=Se.get(I),a.init(M),R.push(a),I.traverseVisible(function(x){x.isLight&&x.layers.test(M.layers)&&(a.pushLight(x),x.castShadow&&a.pushShadow(x))}),c!==I&&c.traverseVisible(function(x){x.isLight&&x.layers.test(M.layers)&&(a.pushLight(x),x.castShadow&&a.pushShadow(x))}),a.setupLights();const y=new Set;return c.traverse(function(x){if(!(x.isMesh||x.isPoints||x.isLine||x.isSprite))return;const J=x.material;if(J)if(Array.isArray(J))for(let oe=0;oe<J.length;oe++){const de=J[oe];Xe(de,I,x),y.add(de)}else Xe(J,I,x),y.add(J)}),a=R.pop(),y},this.compileAsync=function(c,M,I=null){const y=this.compile(c,M,I);return new Promise(x=>{function J(){if(y.forEach(function(oe){he.get(oe).currentProgram.isReady()&&y.delete(oe)}),y.size===0){x(c);return}setTimeout(J,10)}r(J,"checkMaterialsReady"),Ue.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let He=null;function xt(c){He&&He(c)}r(xt,"onAnimationFrame");function St(){Ut.stop()}r(St,"onXRSessionStart");function Wi(){Ut.start()}r(Wi,"onXRSessionEnd");const Ut=new va;Ut.setAnimationLoop(xt),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(c){He=c,ee.setAnimationLoop(c),c===null?Ut.stop():Ut.start()},ee.addEventListener("sessionstart",St),ee.addEventListener("sessionend",Wi),this.render=function(c,M){if(M!==void 0&&M.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),M.parent===null&&M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(M),M=ee.getCamera()),c.isScene===!0&&c.onBeforeRender(v,c,M,z),a=Se.get(c,R.length),a.init(M),R.push(a),$.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),je.setFromProjectionMatrix($,Ii,M.reversedDepth),k=this.localClippingEnabled,We=te.init(this.clippingPlanes,k),f=O.get(c,U.length),f.init(),U.push(f),ee.enabled===!0&&ee.isPresenting===!0){const J=v.xr.getDepthSensingMesh();J!==null&&yn(J,M,-1/0,v.sortObjects)}yn(c,M,0,v.sortObjects),f.finish(),v.sortObjects===!0&&f.sort(ge,xe),Fe=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Fe&&_e.addToRenderList(f,c),this.info.render.frame++,We===!0&&te.beginShadows();const I=a.state.shadowsArray;me.render(I,c,M),We===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const y=f.opaque,x=f.transmissive;if(a.setupLights(),M.isArrayCamera){const J=M.cameras;if(x.length>0)for(let oe=0,de=J.length;oe<de;oe++){const ce=J[oe];Xi(y,x,c,ce)}Fe&&_e.render(c);for(let oe=0,de=J.length;oe<de;oe++){const ce=J[oe];zi(f,c,ce,ce.viewport)}}else x.length>0&&Xi(y,x,c,M),Fe&&_e.render(c),zi(f,c,M);z!==null&&N===0&&(ye.updateMultisampleRenderTarget(z),ye.updateRenderTargetMipmap(z)),c.isScene===!0&&c.onAfterRender(v,c,M),ae.resetDefaultState(),h=-1,u=null,R.pop(),R.length>0?(a=R[R.length-1],We===!0&&te.setGlobalState(v.clippingPlanes,a.state.camera)):a=null,U.pop(),U.length>0?f=U[U.length-1]:f=null};function yn(c,M,I,y){if(c.visible===!1)return;if(c.layers.test(M.layers)){if(c.isGroup)I=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(M);else if(c.isLight)a.pushLight(c),c.castShadow&&a.pushShadow(c);else if(c.isSprite){if(!c.frustumCulled||je.intersectsSprite(c)){y&&Pe.setFromMatrixPosition(c.matrixWorld).applyMatrix4($);const oe=P.update(c),de=c.material;de.visible&&f.push(c,oe,de,I,Pe.z,null)}}else if((c.isMesh||c.isLine||c.isPoints)&&(!c.frustumCulled||je.intersectsObject(c))){const oe=P.update(c),de=c.material;if(y&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),Pe.copy(c.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Pe.copy(oe.boundingSphere.center)),Pe.applyMatrix4(c.matrixWorld).applyMatrix4($)),Array.isArray(de)){const ce=oe.groups;for(let Ae=0,be=ce.length;Ae<be;Ae++){const Me=ce[Ae],Ne=de[Me.materialIndex];Ne&&Ne.visible&&f.push(c,oe,Ne,I,Pe.z,Me)}}else de.visible&&f.push(c,oe,de,I,Pe.z,null)}}const J=c.children;for(let oe=0,de=J.length;oe<de;oe++)yn(J[oe],M,I,y)}r(yn,"projectObject");function zi(c,M,I,y){const x=c.opaque,J=c.transmissive,oe=c.transparent;a.setupLightsView(I),We===!0&&te.setGlobalState(v.clippingPlanes,I),y&&pe.viewport(C.copy(y)),x.length>0&&dn(x,M,I),J.length>0&&dn(J,M,I),oe.length>0&&dn(oe,M,I),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}r(zi,"renderScene");function Xi(c,M,I,y){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;a.state.transmissionRenderTarget[y.id]===void 0&&(a.state.transmissionRenderTarget[y.id]=new It(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?en:bt,minFilter:Kt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const J=a.state.transmissionRenderTarget[y.id],oe=y.viewport||C;J.setSize(oe.z*v.transmissionResolutionScale,oe.w*v.transmissionResolutionScale);const de=v.getRenderTarget(),ce=v.getActiveCubeFace(),Ae=v.getActiveMipmapLevel();v.setRenderTarget(J),v.getClearColor(Y),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),Fe&&_e.render(I);const be=v.toneMapping;v.toneMapping=Rt;const Me=y.viewport;if(y.viewport!==void 0&&(y.viewport=void 0),a.setupLightsView(y),We===!0&&te.setGlobalState(v.clippingPlanes,y),dn(c,I,y),ye.updateMultisampleRenderTarget(J),ye.updateRenderTargetMipmap(J),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ve=0,et=M.length;Ve<et;Ve++){const Ye=M[Ve],ze=Ye.object,Te=Ye.geometry,Qe=Ye.material,Be=Ye.group;if(Qe.side===Tt&&ze.layers.test(y.layers)){const pt=Qe.side;Qe.side=mt,Qe.needsUpdate=!0,Ki(ze,I,y,Te,Qe,Be),Qe.side=pt,Qe.needsUpdate=!0,Ne=!0}}Ne===!0&&(ye.updateMultisampleRenderTarget(J),ye.updateRenderTargetMipmap(J))}v.setRenderTarget(de,ce,Ae),v.setClearColor(Y,Z),Me!==void 0&&(y.viewport=Me),v.toneMapping=be}r(Xi,"renderTransmissionPass");function dn(c,M,I){const y=M.isScene===!0?M.overrideMaterial:null;for(let x=0,J=c.length;x<J;x++){const oe=c[x],de=oe.object,ce=oe.geometry,Ae=oe.group;let be=oe.material;be.allowOverride===!0&&y!==null&&(be=y),de.layers.test(I.layers)&&Ki(de,M,I,ce,be,Ae)}}r(dn,"renderObjects");function Ki(c,M,I,y,x,J){c.onBeforeRender(v,M,I,y,x,J),c.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),x.onBeforeRender(v,M,I,y,c,J),x.transparent===!0&&x.side===Tt&&x.forceSinglePass===!1?(x.side=mt,x.needsUpdate=!0,v.renderBufferDirect(I,M,y,x,c,J),x.side=kt,x.needsUpdate=!0,v.renderBufferDirect(I,M,y,x,c,J),x.side=Tt):v.renderBufferDirect(I,M,y,x,c,J),c.onAfterRender(v,M,I,y,x,J)}r(Ki,"renderObject");function un(c,M,I){M.isScene!==!0&&(M=Ee);const y=he.get(c),x=a.state.lights,J=a.state.shadowsArray,oe=x.state.version,de=H.getParameters(c,x.state,J,M,I),ce=H.getProgramCacheKey(de);let Ae=y.programs;y.environment=c.isMeshStandardMaterial?M.environment:null,y.fog=M.fog,y.envMap=(c.isMeshStandardMaterial?nt:ot).get(c.envMap||y.environment),y.envMapRotation=y.environment!==null&&c.envMap===null?M.environmentRotation:c.envMapRotation,Ae===void 0&&(c.addEventListener("dispose",W),Ae=new Map,y.programs=Ae);let be=Ae.get(ce);if(be!==void 0){if(y.currentProgram===be&&y.lightsStateVersion===oe)return qi(c,de),be}else de.uniforms=H.getUniforms(c),c.onBeforeCompile(de,v),be=H.acquireProgram(de,ce),Ae.set(ce,be),y.uniforms=de.uniforms;const Me=y.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(Me.clippingPlanes=te.uniform),qi(c,de),y.needsLights=qa(c),y.lightsStateVersion=oe,y.needsLights&&(Me.ambientLightColor.value=x.state.ambient,Me.lightProbe.value=x.state.probe,Me.directionalLights.value=x.state.directional,Me.directionalLightShadows.value=x.state.directionalShadow,Me.spotLights.value=x.state.spot,Me.spotLightShadows.value=x.state.spotShadow,Me.rectAreaLights.value=x.state.rectArea,Me.ltc_1.value=x.state.rectAreaLTC1,Me.ltc_2.value=x.state.rectAreaLTC2,Me.pointLights.value=x.state.point,Me.pointLightShadows.value=x.state.pointShadow,Me.hemisphereLights.value=x.state.hemi,Me.directionalShadowMap.value=x.state.directionalShadowMap,Me.directionalShadowMatrix.value=x.state.directionalShadowMatrix,Me.spotShadowMap.value=x.state.spotShadowMap,Me.spotLightMatrix.value=x.state.spotLightMatrix,Me.spotLightMap.value=x.state.spotLightMap,Me.pointShadowMap.value=x.state.pointShadowMap,Me.pointShadowMatrix.value=x.state.pointShadowMatrix),y.currentProgram=be,y.uniformsList=null,be}r(un,"getProgram");function Yi(c){if(c.uniformsList===null){const M=c.currentProgram.getUniforms();c.uniformsList=wn.seqWithValue(M.seq,c.uniforms)}return c.uniformsList}r(Yi,"getUniformList");function qi(c,M){const I=he.get(c);I.outputColorSpace=M.outputColorSpace,I.batching=M.batching,I.batchingColor=M.batchingColor,I.instancing=M.instancing,I.instancingColor=M.instancingColor,I.instancingMorph=M.instancingMorph,I.skinning=M.skinning,I.morphTargets=M.morphTargets,I.morphNormals=M.morphNormals,I.morphColors=M.morphColors,I.morphTargetsCount=M.morphTargetsCount,I.numClippingPlanes=M.numClippingPlanes,I.numIntersection=M.numClipIntersection,I.vertexAlphas=M.vertexAlphas,I.vertexTangents=M.vertexTangents,I.toneMapping=M.toneMapping}r(qi,"updateCommonMaterialProperties");function Ka(c,M,I,y,x){M.isScene!==!0&&(M=Ee),ye.resetTextureUnits();const J=M.fog,oe=y.isMeshStandardMaterial?M.environment:null,de=z===null?v.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:rn,ce=(y.isMeshStandardMaterial?nt:ot).get(y.envMap||oe),Ae=y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,be=!!I.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),Me=!!I.morphAttributes.position,Ne=!!I.morphAttributes.normal,Ve=!!I.morphAttributes.color;let et=Rt;y.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(et=v.toneMapping);const Ye=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ze=Ye!==void 0?Ye.length:0,Te=he.get(y),Qe=a.state.lights;if(We===!0&&(k===!0||c!==u)){const ct=c===u&&y.id===h;te.setState(y,c,ct)}let Be=!1;y.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Qe.state.version||Te.outputColorSpace!==de||x.isBatchedMesh&&Te.batching===!1||!x.isBatchedMesh&&Te.batching===!0||x.isBatchedMesh&&Te.batchingColor===!0&&x.colorTexture===null||x.isBatchedMesh&&Te.batchingColor===!1&&x.colorTexture!==null||x.isInstancedMesh&&Te.instancing===!1||!x.isInstancedMesh&&Te.instancing===!0||x.isSkinnedMesh&&Te.skinning===!1||!x.isSkinnedMesh&&Te.skinning===!0||x.isInstancedMesh&&Te.instancingColor===!0&&x.instanceColor===null||x.isInstancedMesh&&Te.instancingColor===!1&&x.instanceColor!==null||x.isInstancedMesh&&Te.instancingMorph===!0&&x.morphTexture===null||x.isInstancedMesh&&Te.instancingMorph===!1&&x.morphTexture!==null||Te.envMap!==ce||y.fog===!0&&Te.fog!==J||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==te.numPlanes||Te.numIntersection!==te.numIntersection)||Te.vertexAlphas!==Ae||Te.vertexTangents!==be||Te.morphTargets!==Me||Te.morphNormals!==Ne||Te.morphColors!==Ve||Te.toneMapping!==et||Te.morphTargetsCount!==ze)&&(Be=!0):(Be=!0,Te.__version=y.version);let pt=Te.currentProgram;Be===!0&&(pt=un(y,M,x));let Ht=!1,ht=!1,Jt=!1;const Je=pt.getUniforms(),_t=Te.uniforms;if(pe.useProgram(pt.program)&&(Ht=!0,ht=!0,Jt=!0),y.id!==h&&(h=y.id,ht=!0),Ht||u!==c){pe.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),Je.setValue(_,"projectionMatrix",c.projectionMatrix),Je.setValue(_,"viewMatrix",c.matrixWorldInverse);const dt=Je.map.cameraPosition;dt!==void 0&&dt.setValue(_,fe.setFromMatrixPosition(c.matrixWorld)),Ce.logarithmicDepthBuffer&&Je.setValue(_,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)&&Je.setValue(_,"isOrthographic",c.isOrthographicCamera===!0),u!==c&&(u=c,ht=!0,Jt=!0)}if(x.isSkinnedMesh){Je.setOptional(_,x,"bindMatrix"),Je.setOptional(_,x,"bindMatrixInverse");const ct=x.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),Je.setValue(_,"boneTexture",ct.boneTexture,ye))}x.isBatchedMesh&&(Je.setOptional(_,x,"batchingTexture"),Je.setValue(_,"batchingTexture",x._matricesTexture,ye),Je.setOptional(_,x,"batchingIdTexture"),Je.setValue(_,"batchingIdTexture",x._indirectTexture,ye),Je.setOptional(_,x,"batchingColorTexture"),x._colorsTexture!==null&&Je.setValue(_,"batchingColorTexture",x._colorsTexture,ye));const vt=I.morphAttributes;if((vt.position!==void 0||vt.normal!==void 0||vt.color!==void 0)&&j.update(x,I,pt),(ht||Te.receiveShadow!==x.receiveShadow)&&(Te.receiveShadow=x.receiveShadow,Je.setValue(_,"receiveShadow",x.receiveShadow)),y.isMeshGouraudMaterial&&y.envMap!==null&&(_t.envMap.value=ce,_t.flipEnvMap.value=ce.isCubeTexture&&ce.isRenderTargetTexture===!1?-1:1),y.isMeshStandardMaterial&&y.envMap===null&&M.environment!==null&&(_t.envMapIntensity.value=M.environmentIntensity),ht&&(Je.setValue(_,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&Ya(_t,Jt),J&&y.fog===!0&&q.refreshFogUniforms(_t,J),q.refreshMaterialUniforms(_t,y,V,ie,a.state.transmissionRenderTarget[c.id]),wn.upload(_,Yi(Te),_t,ye)),y.isShaderMaterial&&y.uniformsNeedUpdate===!0&&(wn.upload(_,Yi(Te),_t,ye),y.uniformsNeedUpdate=!1),y.isSpriteMaterial&&Je.setValue(_,"center",x.center),Je.setValue(_,"modelViewMatrix",x.modelViewMatrix),Je.setValue(_,"normalMatrix",x.normalMatrix),Je.setValue(_,"modelMatrix",x.matrixWorld),y.isShaderMaterial||y.isRawShaderMaterial){const ct=y.uniformsGroups;for(let dt=0,Nn=ct.length;dt<Nn;dt++){const Dt=ct[dt];De.update(Dt,pt),De.bind(Dt,pt)}}return pt}r(Ka,"setProgram");function Ya(c,M){c.ambientLightColor.needsUpdate=M,c.lightProbe.needsUpdate=M,c.directionalLights.needsUpdate=M,c.directionalLightShadows.needsUpdate=M,c.pointLights.needsUpdate=M,c.pointLightShadows.needsUpdate=M,c.spotLights.needsUpdate=M,c.spotLightShadows.needsUpdate=M,c.rectAreaLights.needsUpdate=M,c.hemisphereLights.needsUpdate=M}r(Ya,"markUniformsLightsNeedsUpdate");function qa(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}r(qa,"materialNeedsLights"),this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(c,M,I){const y=he.get(c);y.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,y.__autoAllocateDepthBuffer===!1&&(y.__useRenderToTexture=!1),he.get(c.texture).__webglTexture=M,he.get(c.depthTexture).__webglTexture=y.__autoAllocateDepthBuffer?void 0:I,y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,M){const I=he.get(c);I.__webglFramebuffer=M,I.__useDefaultFramebuffer=M===void 0};const $a=_.createFramebuffer();this.setRenderTarget=function(c,M=0,I=0){z=c,b=M,N=I;let y=!0,x=null,J=!1,oe=!1;if(c){const ce=he.get(c);if(ce.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(_.FRAMEBUFFER,null),y=!1;else if(ce.__webglFramebuffer===void 0)ye.setupRenderTarget(c);else if(ce.__hasExternalTextures)ye.rebindTextures(c,he.get(c.texture).__webglTexture,he.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){const Me=c.depthTexture;if(ce.__boundDepthTexture!==Me){if(Me!==null&&he.has(Me)&&(c.width!==Me.image.width||c.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(c)}}const Ae=c.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(oe=!0);const be=he.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(be[M])?x=be[M][I]:x=be[M],J=!0):c.samples>0&&ye.useMultisampledRTT(c)===!1?x=he.get(c).__webglMultisampledFramebuffer:Array.isArray(be)?x=be[I]:x=be,C.copy(c.viewport),G.copy(c.scissor),K=c.scissorTest}else C.copy(Ie).multiplyScalar(V).floor(),G.copy(Ge).multiplyScalar(V).floor(),K=tt;if(I!==0&&(x=$a),pe.bindFramebuffer(_.FRAMEBUFFER,x)&&y&&pe.drawBuffers(c,x),pe.viewport(C),pe.scissor(G),pe.setScissorTest(K),J){const ce=he.get(c.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+M,ce.__webglTexture,I)}else if(oe){const ce=M;for(let Ae=0;Ae<c.textures.length;Ae++){const be=he.get(c.textures[Ae]);_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0+Ae,be.__webglTexture,I,ce)}}else if(c!==null&&I!==0){const ce=he.get(c.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,ce.__webglTexture,I)}h=-1},this.readRenderTargetPixels=function(c,M,I,y,x,J,oe,de=0){if(!(c&&c.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ce=he.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&oe!==void 0&&(ce=ce[oe]),ce){pe.bindFramebuffer(_.FRAMEBUFFER,ce);try{const Ae=c.textures[de],be=Ae.format,Me=Ae.type;if(!Ce.textureFormatReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}M>=0&&M<=c.width-y&&I>=0&&I<=c.height-x&&(c.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+de),_.readPixels(M,I,y,x,ve.convert(be),ve.convert(Me),J))}finally{const Ae=z!==null?he.get(z).__webglFramebuffer:null;pe.bindFramebuffer(_.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(c,M,I,y,x,J,oe,de=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ce=he.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&oe!==void 0&&(ce=ce[oe]),ce)if(M>=0&&M<=c.width-y&&I>=0&&I<=c.height-x){pe.bindFramebuffer(_.FRAMEBUFFER,ce);const Ae=c.textures[de],be=Ae.format,Me=Ae.type;if(!Ce.textureFormatReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ne=_.createBuffer();_.bindBuffer(_.PIXEL_PACK_BUFFER,Ne),_.bufferData(_.PIXEL_PACK_BUFFER,J.byteLength,_.STREAM_READ),c.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+de),_.readPixels(M,I,y,x,ve.convert(be),ve.convert(Me),0);const Ve=z!==null?he.get(z).__webglFramebuffer:null;pe.bindFramebuffer(_.FRAMEBUFFER,Ve);const et=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return _.flush(),await no(_,et,4),_.bindBuffer(_.PIXEL_PACK_BUFFER,Ne),_.getBufferSubData(_.PIXEL_PACK_BUFFER,0,J),_.deleteBuffer(Ne),_.deleteSync(et),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,M=null,I=0){const y=Math.pow(2,-I),x=Math.floor(c.image.width*y),J=Math.floor(c.image.height*y),oe=M!==null?M.x:0,de=M!==null?M.y:0;ye.setTexture2D(c,0),_.copyTexSubImage2D(_.TEXTURE_2D,I,0,0,oe,de,x,J),pe.unbindTexture()};const Za=_.createFramebuffer(),Qa=_.createFramebuffer();this.copyTextureToTexture=function(c,M,I=null,y=null,x=0,J=null){J===null&&(x!==0?(Vn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=x,x=0):J=0);let oe,de,ce,Ae,be,Me,Ne,Ve,et;const Ye=c.isCompressedTexture?c.mipmaps[J]:c.image;if(I!==null)oe=I.max.x-I.min.x,de=I.max.y-I.min.y,ce=I.isBox3?I.max.z-I.min.z:1,Ae=I.min.x,be=I.min.y,Me=I.isBox3?I.min.z:0;else{const vt=Math.pow(2,-x);oe=Math.floor(Ye.width*vt),de=Math.floor(Ye.height*vt),c.isDataArrayTexture?ce=Ye.depth:c.isData3DTexture?ce=Math.floor(Ye.depth*vt):ce=1,Ae=0,be=0,Me=0}y!==null?(Ne=y.x,Ve=y.y,et=y.z):(Ne=0,Ve=0,et=0);const ze=ve.convert(M.format),Te=ve.convert(M.type);let Qe;M.isData3DTexture?(ye.setTexture3D(M,0),Qe=_.TEXTURE_3D):M.isDataArrayTexture||M.isCompressedArrayTexture?(ye.setTexture2DArray(M,0),Qe=_.TEXTURE_2D_ARRAY):(ye.setTexture2D(M,0),Qe=_.TEXTURE_2D),_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,M.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,M.unpackAlignment);const Be=_.getParameter(_.UNPACK_ROW_LENGTH),pt=_.getParameter(_.UNPACK_IMAGE_HEIGHT),Ht=_.getParameter(_.UNPACK_SKIP_PIXELS),ht=_.getParameter(_.UNPACK_SKIP_ROWS),Jt=_.getParameter(_.UNPACK_SKIP_IMAGES);_.pixelStorei(_.UNPACK_ROW_LENGTH,Ye.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Ye.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Ae),_.pixelStorei(_.UNPACK_SKIP_ROWS,be),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Me);const Je=c.isDataArrayTexture||c.isData3DTexture,_t=M.isDataArrayTexture||M.isData3DTexture;if(c.isDepthTexture){const vt=he.get(c),ct=he.get(M),dt=he.get(vt.__renderTarget),Nn=he.get(ct.__renderTarget);pe.bindFramebuffer(_.READ_FRAMEBUFFER,dt.__webglFramebuffer),pe.bindFramebuffer(_.DRAW_FRAMEBUFFER,Nn.__webglFramebuffer);for(let Dt=0;Dt<ce;Dt++)Je&&(_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,he.get(c).__webglTexture,x,Me+Dt),_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,he.get(M).__webglTexture,J,et+Dt)),_.blitFramebuffer(Ae,be,oe,de,Ne,Ve,oe,de,_.DEPTH_BUFFER_BIT,_.NEAREST);pe.bindFramebuffer(_.READ_FRAMEBUFFER,null),pe.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else if(x!==0||c.isRenderTargetTexture||he.has(c)){const vt=he.get(c),ct=he.get(M);pe.bindFramebuffer(_.READ_FRAMEBUFFER,Za),pe.bindFramebuffer(_.DRAW_FRAMEBUFFER,Qa);for(let dt=0;dt<ce;dt++)Je?_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,vt.__webglTexture,x,Me+dt):_.framebufferTexture2D(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,vt.__webglTexture,x),_t?_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,ct.__webglTexture,J,et+dt):_.framebufferTexture2D(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,ct.__webglTexture,J),x!==0?_.blitFramebuffer(Ae,be,oe,de,Ne,Ve,oe,de,_.COLOR_BUFFER_BIT,_.NEAREST):_t?_.copyTexSubImage3D(Qe,J,Ne,Ve,et+dt,Ae,be,oe,de):_.copyTexSubImage2D(Qe,J,Ne,Ve,Ae,be,oe,de);pe.bindFramebuffer(_.READ_FRAMEBUFFER,null),pe.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else _t?c.isDataTexture||c.isData3DTexture?_.texSubImage3D(Qe,J,Ne,Ve,et,oe,de,ce,ze,Te,Ye.data):M.isCompressedArrayTexture?_.compressedTexSubImage3D(Qe,J,Ne,Ve,et,oe,de,ce,ze,Ye.data):_.texSubImage3D(Qe,J,Ne,Ve,et,oe,de,ce,ze,Te,Ye):c.isDataTexture?_.texSubImage2D(_.TEXTURE_2D,J,Ne,Ve,oe,de,ze,Te,Ye.data):c.isCompressedTexture?_.compressedTexSubImage2D(_.TEXTURE_2D,J,Ne,Ve,Ye.width,Ye.height,ze,Ye.data):_.texSubImage2D(_.TEXTURE_2D,J,Ne,Ve,oe,de,ze,Te,Ye);_.pixelStorei(_.UNPACK_ROW_LENGTH,Be),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,pt),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Ht),_.pixelStorei(_.UNPACK_SKIP_ROWS,ht),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Jt),J===0&&M.generateMipmaps&&_.generateMipmap(Qe),pe.unbindTexture()},this.initRenderTarget=function(c){he.get(c).__webglFramebuffer===void 0&&ye.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?ye.setTextureCube(c,0):c.isData3DTexture?ye.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?ye.setTexture2DArray(c,0):ye.setTexture2D(c,0),pe.unbindTexture()},this.resetState=function(){b=0,N=0,z=null,pe.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(n),t.unpackColorSpace=it._getUnpackColorSpace()}}export{fr as ACESFilmicToneMapping,Xt as AddEquation,hr as AddOperation,Jn as AdditiveBlending,lr as AgXToneMapping,ca as AlphaFormat,ta as AlwaysCompare,En as AlwaysDepth,pa as ArrayCamera,mt as BackSide,Fn as BoxGeometry,nn as BufferAttribute,Hn as BufferGeometry,oa as ByteType,dr as CineonToneMapping,Yr as ClampToEdgeWrapping,qe as Color,it as ColorManagement,br as ConstantAlphaFactor,Lr as ConstantColorFactor,Wt as CubeReflectionMapping,wt as CubeRefractionMapping,ir as CubeTexture,jt as CubeUVReflectionMapping,$n as CullFaceBack,kr as CullFaceFront,Vr as CullFaceNone,Wr as CustomBlending,sr as CustomToneMapping,rr as Data3DTexture,kn as DataArrayTexture,xn as DepthFormat,cn as DepthStencilFormat,zn as DepthTexture,Tt as DoubleSide,yr as DstAlphaFactor,Nr as DstColorFactor,jr as EqualCompare,gn as EqualDepth,pn as EquirectangularReflectionMapping,hn as EquirectangularRefractionMapping,On as Euler,ua as EventDispatcher,wi as ExternalTexture,Pt as FloatType,kt as FrontSide,qn as Frustum,Xn as GLSL3,Qr as GreaterCompare,_n as GreaterDepth,Jr as GreaterEqualCompare,vn as GreaterEqualDepth,en as HalfFloatType,Gn as IntType,Er as Layers,ea as LessCompare,Sn as LessDepth,Wn as LessEqualCompare,on as LessEqualDepth,yt as LinearFilter,Kt as LinearMipmapLinearFilter,Tn as LinearMipmapNearestFilter,rn as LinearSRGBColorSpace,pr as LinearToneMapping,Yn as LinearTransfer,Oe as Matrix3,Vt as Matrix4,Xr as MaxEquation,At as Mesh,er as MeshBasicMaterial,Mr as MeshDepthMaterial,xr as MeshDistanceMaterial,zr as MinEquation,Kr as MirroredRepeatWrapping,mr as MixOperation,Zn as MultiplyBlending,_r as MultiplyOperation,zt as NearestFilter,sn as NearestMipmapLinearFilter,$r as NearestMipmapNearestFilter,cr as NeutralToneMapping,na as NeverCompare,Mn as NeverDepth,Lt as NoBlending,Nt as NoColorSpace,Rt as NoToneMapping,an as NormalBlending,Zr as NotEqualCompare,mn as NotEqualDepth,Sr as ObjectSpaceNormalMap,Gr as OneFactor,Cr as OneMinusConstantAlphaFactor,Pr as OneMinusConstantColorFactor,Ur as OneMinusDstAlphaFactor,Dr as OneMinusDstColorFactor,wr as OneMinusSrcAlphaFactor,Ir as OneMinusSrcColorFactor,ji as OrthographicCamera,Kn as PCFShadowMap,or as PCFSoftShadowMap,Gi as PMREMGenerator,tn as PerspectiveCamera,Qi as Plane,Bn as PlaneGeometry,Ui as RED_GREEN_RGTC2_Format,Pi as RED_RGTC1_Format,_a as REVISION,Tr as RGBADepthPacking,Et as RGBAFormat,ii as RGBAIntegerFormat,Ti as RGBA_ASTC_10x10_Format,Si as RGBA_ASTC_10x5_Format,Ei as RGBA_ASTC_10x6_Format,Mi as RGBA_ASTC_10x8_Format,xi as RGBA_ASTC_12x10_Format,Ai as RGBA_ASTC_12x12_Format,di as RGBA_ASTC_4x4_Format,ui as RGBA_ASTC_5x4_Format,pi as RGBA_ASTC_5x5_Format,hi as RGBA_ASTC_6x5_Format,mi as RGBA_ASTC_6x6_Format,_i as RGBA_ASTC_8x5_Format,vi as RGBA_ASTC_8x6_Format,gi as RGBA_ASTC_8x8_Format,Ri as RGBA_BPTC_Format,fi as RGBA_ETC2_EAC_Format,si as RGBA_PVRTC_2BPPV1_Format,oi as RGBA_PVRTC_4BPPV1_Format,Rn as RGBA_S3TC_DXT1_Format,Cn as RGBA_S3TC_DXT3_Format,bn as RGBA_S3TC_DXT5_Format,la as RGBFormat,Ci as RGB_BPTC_SIGNED_Format,bi as RGB_BPTC_UNSIGNED_Format,ci as RGB_ETC1_Format,li as RGB_ETC2_Format,ai as RGB_PVRTC_2BPPV1_Format,ri as RGB_PVRTC_4BPPV1_Format,An as RGB_S3TC_DXT1_Format,da as RGFormat,ni as RGIntegerFormat,fa as RedFormat,ti as RedIntegerFormat,ur as ReinhardToneMapping,qr as RepeatWrapping,Ar as ReverseSubtractEquation,Di as SIGNED_RED_GREEN_RGTC2_Format,Li as SIGNED_RED_RGTC1_Format,ma as SRGBColorSpace,Ke as SRGBTransfer,we as ShaderChunk,gt as ShaderLib,Ct as ShaderMaterial,sa as ShortType,Or as SrcAlphaFactor,Fr as SrcAlphaSaturateFactor,Br as SrcColorFactor,Rr as SubtractEquation,Qn as SubtractiveBlending,gr as TangentSpaceNormalMap,ar as Texture,nr as Uint16BufferAttribute,tr as Uint32BufferAttribute,re as UniformsLib,vr as UniformsUtils,bt as UnsignedByteType,aa as UnsignedInt101111Type,qt as UnsignedInt248Type,ra as UnsignedInt5999Type,Yt as UnsignedIntType,jn as UnsignedShort4444Type,ei as UnsignedShort5551Type,ln as UnsignedShortType,Mt as VSMShadowMap,lt as Vector2,ke as Vector3,ft as Vector4,Ii as WebGLCoordinateSystem,Ji as WebGLCubeRenderTarget,It as WebGLRenderTarget,Gf as WebGLRenderer,Xa as WebGLUtils,Pn as WebXRController,Hr as ZeroFactor,ha as createCanvasElement};
