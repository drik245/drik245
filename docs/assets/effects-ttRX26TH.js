import{$ as e,R as t,V as n,Xt as r,Y as i,Yt as a,a as o,c as s,fn as c,i as l,pn as u}from"./three.core-Cc7-M4WA.js";function d(e,t){let n=new c,r=new c,i=0,a=0;function o(o){if(o.pointerType===`touch`)return;let s=e.getBoundingClientRect();n.set((o.clientX-s.left)/s.width*2-1,1-(o.clientY-s.top)/s.height*2),!a&&!i&&r.copy(n),i=1,t()}function s(){i=0,t()}return e.addEventListener(`pointermove`,o),e.addEventListener(`pointerleave`,s),e.addEventListener(`pointercancel`,s),window.addEventListener(`blur`,s),{position:r,reset:function(){a=i=0},get strength(){return a},advance(e){let t=1-Math.exp(-e*15);return r.lerp(n,t),a+=(i-a)*t,Math.abs(i-a)+r.distanceTo(n)>.001||(r.copy(n),a=i,!1)},dispose(){e.removeEventListener(`pointermove`,o),e.removeEventListener(`pointerleave`,s),e.removeEventListener(`pointercancel`,s),window.removeEventListener(`blur`,s)}}}function f(){let e=new s([[-1.11,-.41,.3],[-.76,.26,.25],[-.55,.53,.09],[-.39,.53,-.18],[-.24,.34,-.39],[0,0,-.46],[.24,-.34,-.39],[.39,-.53,-.18],[.55,-.53,.09],[.76,-.26,.25],[1.11,.41,.3]].map(e=>new u(...e))),t=new o,n=[],r=[];for(let t=0;t<=152;t++){let i=t/152,a=e.getPointAt(i),o=e.getTangentAt(i),s=new u(.84,-.37-.22*Math.cos(i*2*Math.PI),.3*Math.cos(i*2*Math.PI)).normalize(),c=new u().crossVectors(o,s).normalize();s.applyAxisAngle(o,.16*Math.sin(i*2*Math.PI+.45)),c.crossVectors(o,s).normalize();for(let e=0;e<40;e++){let i=2*Math.PI*e/40,o=Math.cos(i),l=.027*Math.sin(i)+.055*o*o,u=a.clone().addScaledVector(s,.375*o).addScaledVector(c,l);if(n.push(u.x,u.y,u.z),t<152){let n=t*40+e,i=t*40+(e+1)%40;r.push(n,i,n+40,i,i+40,n+40)}}}for(let e of[0,6080])for(let t=0;t<20;t++){let n=e+t,i=e+(40-t)%40;t&&r.push(n,i,i-1),t<19&&r.push(n,t?i-1:e+40-1,n+1)}return t.setAttribute(`position`,new l(new Float32Array(n),3)),t.setIndex(r),t.computeVertexNormals(),t}var p=(e,o)=>{let s=new a,c=new i(-1,1,1,-1,.1,12);c.position.z=5;let l=d(e,o),u=f(),p=new r({side:2,vertexShader:`
      varying vec3 n;
      varying vec3 point;
      void main() {
        n = normalMatrix * normal;
        point = (modelViewMatrix * vec4(position,1.)).xyz;
        gl_Position = projectionMatrix * vec4(point,1.);
      }`,fragmentShader:`
      varying vec3 n;
      varying vec3 point;
      float softbox(float distance,float size,float blur) {
        return 1.-smoothstep(size,size+blur,abs(distance));
      }
      void main() {
        vec3 normal = normalize(n + vec3(.07*sin(4.*point.y),.06*cos(3.*point.x),0.));
        vec3 eye = normalize(-point);
        vec3 ray = reflect(-eye,normal);
        float h = dot(ray,normalize(vec3(-.38,.92,.31)));
        float side = dot(ray,normalize(vec3(.84,.14,.58)));
        float rim = pow(1.-abs(dot(eye,normal)),3.);
        vec3 metal = vec3(.045,.049,.061) + vec3(.35,.37,.42)*smoothstep(-.5,.65,h);
        metal += .66*softbox(h-.64,.088,.25);
        metal += .76*softbox(h+.64,.06,.24);
        metal += .75*softbox(side-.44,.025,.09);
        metal *= 1.-.93*softbox(h-.03,.07,.15);
        metal += vec3(.65,.65,.6)*rim; metal *= 1.-.83*softbox(side+.47,.06,.26);
        gl_FragColor = vec4(metal,1.);
      }`}),m=new n(u,p);return s.add(m),{scene:s,camera:c,pause:l.reset,reset:l.reset,update({width:e,height:n,dt:r,progress:i}){let a=l.advance(r),o=Math.min(e/3.18,n/2.18);c.right=e/(o*2),c.left=-c.right,c.top=n/(o*2),c.bottom=-c.top,c.updateProjectionMatrix();let s=t.smoothstep(i,.03,.65)-.5;return m.rotation.set(-.08+.32*s-.32*l.position.y*l.strength,.94*s+.44*l.position.x*l.strength,.16+.13*s),a},dispose(){l.dispose(),u.dispose(),p.dispose()}}};function m(e){let t=2301;function n(){return(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}let r=new Float32Array(e*3);for(let t=0;t<e;t++)r[t*3]=n(),r[t*3+1]=n()+n()+n()-1.5,r[t*3+2]=n();let i=new o;return i.setAttribute(`position`,new l(r,3)),i}var h=(n,o)=>{let s=new a,l=new i,u=d(n,o),f=m(24e3),p={morph:{value:0},pointer:{value:u.position},force:{value:0},aspect:{value:new c},size:{value:1},intensity:{value:1}},h=new r({uniforms:p,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`
      uniform float morph, force, size, intensity;
      uniform vec2 pointer, aspect;
      varying vec3 color;
      void main() {
        float t = position.x;
        float a = 6.2831853 * t;
        float grain = position.y;
        float z = position.z;
        float pulse = sin(a*2.+.5)*sin(a*.5);
        float thickness = .18 + .074 * cos(a*3.);
        float wave = .37*pulse + .105*sin(a*4.+z*1.3) + grain*thickness;
        vec2 start = vec2((t-.5)*1.86/aspect.x,wave);
        float r = .694 + grain*.115 + .034*sin(a*4.+z*3.);
        vec2 end = vec2(-sin(a),cos(a))*r;
        vec2 p = mix(start,end,morph);
        vec2 d = p - pointer/aspect;
        float nearPointer = 1.-smoothstep(0.,.4,length(d));
        p += d/max(.01,length(d)) * nearPointer * force * .15;
        float glint = smoothstep(.955,1.,z);
        vec3 silver = mix(vec3(.36,.42,.55),vec3(.92,.96,1.),z);
        color = mix(silver,vec3(.77,1.,.09),smoothstep(.75,.93,t));
        color *= (.69+glint*.58+force*nearPointer*.55)*intensity;
        gl_Position = vec4(p*aspect,0.,1.);
        gl_PointSize = max(1.,size*(.8+.65*z+1.1*glint));
      }`,fragmentShader:`
      varying vec3 color;
      void main() {
        vec2 d = gl_PointCoord - .5;
        float q = dot(d,d);
        float halo = exp(-15.*q)*.33;
        float core = exp(-52.*q);
        gl_FragColor = vec4(color, core+halo);
      }`}),g=new e(f,h);return g.frustumCulled=!1,s.add(g),{scene:s,camera:l,update:function({width:e,height:n,progress:r,quality:i,dt:a}){let o=Math.min(e,n),s=i===`full`,c=Math.min(devicePixelRatio,s?1.75:1.25,Math.sqrt((s?25e5:1e6)/(innerWidth*innerHeight))),l=Math.min(s?24e3:6e3,Math.max(3e3,Math.round(o*39)));f.setDrawRange(0,l),p.morph.value=t.smoothstep(r,.15,.6),p.aspect.value.set(o/e,o/n),p.size.value=c*t.clamp(o/180,1.15,2.7),p.intensity.value=Math.min(1.8,Math.sqrt(o*39/l));let d=u.advance(a);return p.force.value=u.strength,d},pause:u.reset,reset:u.reset,dispose(){u.dispose(),f.dispose(),h.dispose()}}};export{h as particles,p as sculpture};