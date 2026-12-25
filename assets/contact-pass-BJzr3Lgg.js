import{b2 as i,g as c,M as l}from"./three-BrlM6L8u.js";class m extends i{constructor(e){super({uniforms:{tDiffuse:{value:null},sceneDepth:{value:null},inverseProjection:{value:new l},focalLength:{value:new c}},vertexShader:`varying vec2 tex;
        void main(){ tex=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 tex;
        uniform sampler2D tDiffuse, sceneDepth;
        uniform mat4 inverseProjection;
        uniform vec2 focalLength;
        vec3 viewPos(vec2 uv) {
          float z=texture2D(sceneDepth,uv).x;
          vec4 p=inverseProjection * vec4(uv*2.-1.,z*2.-1.,1.);
          return p.xyz/p.w;
        }
        void main(){
          vec4 color=texture2D(tDiffuse,tex);
          vec3 p=viewPos(tex);
          vec3 normal=cross(dFdx(p),dFdy(p));
          if(p.z> -12. && dot(normal,normal)>1.e-18){
            normal=normalize(normal);
            vec2 reach=focalLength*min(.24, .23/-p.z);
            float angle=1.34*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
            vec2 dir=vec2(cos(angle),sin(angle));
            float occlusion=0.;
            for(int i=0;i<16;i++){
              float t=(float(i)+.7)/16.;
              vec3 delta=viewPos(tex+dir*reach*(.04+.96*t*t))-p;
              float d=length(delta);
              occlusion+=max(0.,(dot(normal,delta)-.001)/max(.001,d)-.095)*(1.-smoothstep(.035,.30,d));
              dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
            }
            float shade=1.-min(.57,occlusion*.175);
            color.rgb*=mix(shade,1.,smoothstep(.6,2.,max(color.r,max(color.g,color.b))));
          }
          vec2 corner=tex*2.-1.;
          color.rgb*=1.-.145*smoothstep(.38,1.84,dot(corner,corner));
          // Guard mobile FP16 HalfFloat render targets against NaN/Inf before UnrealBloomPass
          color.rgb=vec3(
            color.r>=0.?min(color.r,12.):0.,
            color.g>=0.?min(color.g,12.):0.,
            color.b>=0.?min(color.b,12.):0.
          );
          gl_FragColor=color;
        }`}),this.camera=e,this.uniforms.inverseProjection.value=e.projectionMatrixInverse,this.material.depthTest=this.material.depthWrite=!1}render(e,t,o,a,n){this.uniforms.sceneDepth.value=o.depthTexture;const r=this.camera.projectionMatrix.elements;this.uniforms.focalLength.value.set(.5*r[0],.5*r[5]),super.render(e,t,o,a,n)}}export{m as C};
