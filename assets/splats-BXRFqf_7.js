import{P as x,S,a as k,d as l}from"./spark-C9tMpR8O.js";import{a as v,C as $,Q as q}from"./three-DH7o74P4.js";const C=new q;function w(r=1337){let a=r>>>0;return()=>(a=a*1664525+1013904223>>>0,a/4294967296)}function V(r,a,{isMobile:n=!1}={}){const c=new k({renderer:r,lodSplatCount:n?55e3:14e4,maxStdDev:Math.sqrt(7)});return a.add(c),c}function M(r,a=!1){const n=l.dynoFloat(-1),c=l.dynoVec3(r.clone()),e=l.Gsplat,p=l.dynoBlock({gsplat:e},{gsplat:e},({gsplat:f})=>({gsplat:new l.Dyno({inTypes:{s:e,p:"float",pivot:"vec3"},outTypes:{result:e},inputs:{s:f,p:n,pivot:c},statements:({inputs:u,outputs:d})=>{const{s:m,p:s,pivot:o}=u,t=d.result;return[`
          ${t} = ${m};
          float q = clamp(${s}, 0.0, 1.0);
          float visibleMask = step(0.0, ${s});
          float id = float(${t}.index);
          float rA = fract(sin(id * 19.392 + 17.17) * 17413.83);
          float rB = fract(sin(id * 71.158 + 54.89) * 12410.26);
          float rC = fract(sin(id * 59.810 + 90.12) * 56607.12);
          vec3 local = ${t}.center - ${o};
          vec3 scatter = vec3(rA - 0.5, rB - 0.42, rC - 0.5);
          ${a?`
            float order = clamp(q * 1.38 - rA * 0.34, 0.0, 1.0);
            float form = smoothstep(0.0, 0.96, order);
            vec3 origin = vec3(0.0, 0.24, 0.0);
            vec3 swirl = vec3(
              cos(rC * 6.2831 + q * 7.2),
              rB * 0.85,
              sin(rC * 6.2831 + q * 7.2)
            );
            ${t}.center = ${o} + mix(origin + swirl * (0.07 + rA * 0.28), local, form);
            ${t}.rgba.a *= smoothstep(0.0, 0.24, order) * visibleMask;
            ${t}.scales *= mix(1.48, 1.0, form);
            ${t}.rgba.rgb = mix(${t}.rgba.rgb, vec3(1.0, 0.72, 0.32), 0.42 * (1.0 - form));
          `:`
            float rush = 1.0 - exp(-q * 6.2);
            vec3 dir = normalize(vec3(local.x, local.y - 0.16, local.z) + scatter * 0.52 + vec3(0.0001));
            ${t}.center += dir * (0.22 + rA * 0.73) * rush + scatter * q * 0.29;
            ${t}.center.y += 0.36 * rush - 0.59 * q * q;
            ${t}.rgba.a *= (1.0 - smoothstep(0.22 + rB * 0.28, 1.0, q)) * visibleMask;
            ${t}.scales *= mix(0.86 + rC * 0.52, 0.28, q);
            ${t}.rgba.rgb = mix(${t}.rgba.rgb, vec3(1.0, 0.78, 0.38), (0.28 + rB * 0.38) * (1.0 - q));
          `}
          if (${t}.rgba.a < 0.004) { ${t}.flags = 0u; }
        `]}}).outputs.result}));return{prog:n,center:c,modifier:p}}function A(r,a,n,c=101){const e=w(c),p=2250,f=new x({maxSplats:p+64}),i=new v,u=new v,d=new $,m=a.map(t=>new $(t));for(let t=0;t<p;t++){const g=t%3,b=e()<.5?-1:1;i.set((e()-.5)*r[0],(e()-.5)*r[1],(e()-.5)*r[2]),i.setComponent(g,r[g]*.5*b),i.y+=r[1]*.5;const h=Math.abs(i.x)<.048||Math.abs(i.z)<.048,y=.005+e()*.0095;u.setScalar(y),d.copy(m[h?1:t%11===0?2:0]).multiplyScalar(.76+e()*.36),f.pushSplat(i,u,C,.72+e()*.26,d)}const s=M(n,!1),o=new S({packedSplats:f,worldModifier:s.modifier});return o.position.copy(n),o.frustumCulled=!1,{mesh:o,prog:s.prog,center:s.center,active:!1,progress:-1,trigger(t){t&&(o.position.copy(t),s.center.value.copy(t)),this.active=!0,this.progress=0,s.prog.value=0,o.updateVersion()},tick(t){this.active&&(this.progress+=t*.72,this.progress>=1.02?(this.active=!1,this.progress=-1,s.prog.value=-1,o.updateVersion()):(s.prog.value=this.progress,o.updateVersion()))}}}export{A as createGiftBurstSplat,V as createSparkSystem};
