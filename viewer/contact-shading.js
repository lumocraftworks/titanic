import * as T from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'

// Screen-space ambient occlusion. Reconstruct positions from the current
// frame so moving between ship sections requires no per-mesh baking.
const fragmentShader=`
uniform sampler2D frameColor;
uniform sampler2D frameDepth;
uniform mat4 inverseProjection;
uniform vec2 pixel;
varying vec2 at;

vec3 viewPoint(vec2 uv){
 float depth=texture2D(frameDepth,uv).x;
 vec4 v=inverseProjection*vec4(uv*2.-1.,depth*2.-1.,1.);
 return v.xyz/v.w;
}

vec3 tangent(vec3 p,vec2 stepUV){
 vec3 a=viewPoint(at+stepUV)-p;
 vec3 b=p-viewPoint(at-stepUV);
 return abs(a.z)<abs(b.z)?a:b;
}

float contact(){
 vec3 p=viewPoint(at);
 if(p.z < -45.)return 0.;
 vec3 dx=tangent(p,vec2(pixel.x,0.));
 vec3 dy=tangent(p,vec2(0.,pixel.y));
 vec3 n=cross(dx,dy);
 if(dot(n,n)<1e-22)return 0.;
 n=normalize(n);
 // Limit occlusion to nearby geometry. Reject remote silhouettes,
 // grazing angles on flat surfaces and samples outside the viewport.
 float reach=clamp(.36/max(abs(dx.x),.00001),3.,54.);
 // Interleave the taps to avoid visible rings along straight mouldings.
 float offset=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
 float sum=0.;
 for(int i=0;i<16;i++){
   float angle=float(i)*2.399963+offset;
   float r=(float(i)+1.)/16.;
   vec2 uv=at+vec2(cos(angle),sin(angle))*pixel*max(1.,reach*r*r);
   if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))continue;
   vec3 v=viewPoint(uv)-p;
   float d=max(.0001,length(v));
   float elevation=max(0.,(dot(n,v)-.0015)/d-.06);
   sum+=elevation*(1.-smoothstep(.045,.42,d));
 }
 return min(.46,sum*.135)*(1.-smoothstep(18.,45.,-p.z));
}
void main(){
 vec4 c=texture2D(frameColor,at);
 gl_FragColor=vec4(c.rgb*(1.-contact()),c.a);
 #include <colorspace_fragment>
}`

export function contactShading(renderer){
 const size=new T.Vector2()
 const uniforms={
   frameColor:{value:null},frameDepth:{value:null},
   inverseProjection:{value:new T.Matrix4()},pixel:{value:new T.Vector2()}
 }
 const quad=new FullScreenQuad(new T.ShaderMaterial({
   uniforms,depthTest:false,depthWrite:false,
   vertexShader:'varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader
 }))
 let target
 function release(){
   if(!target)return
   target.dispose()
   target=null
   uniforms.frameColor.value=uniforms.frameDepth.value=null
 }
 function draw(scene,camera){
   const {x:w,y:h}=renderer.getDrawingBufferSize(size)
   if(target&&(target.width!==w||target.height!==h))release()
   if(!target){
     target=new T.WebGLRenderTarget(w,h,{
       colorSpace:T.SRGBColorSpace,depthTexture:new T.DepthTexture(w,h),
       samples:Math.min(2,renderer.capabilities.maxSamples)
     })
     uniforms.frameColor.value=target.texture
     uniforms.frameDepth.value=target.depthTexture
     uniforms.pixel.value.set(1/w,1/h)
   }
   uniforms.inverseProjection.value.copy(camera.projectionMatrixInverse)
   const reset=renderer.info.autoReset
   try{
     renderer.setRenderTarget(target)
     renderer.render(scene,camera)
     renderer.setRenderTarget(null)
     // Keep the ship in the statistics when drawing the final triangle.
     renderer.info.autoReset=false
     quad.render(renderer)
   }finally{
     renderer.info.autoReset=reset
     renderer.setRenderTarget(null)
   }
 }
 return {draw,release}
}
