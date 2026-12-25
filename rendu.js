/* Rendu cinéma : image en haute dynamique, halo des lumières, rayons du soleil, étalonnage. */
window.creerRendu=function(gl,mobile){
const T=THREE,ext=gl.extensions,hdr=ext.has('EXT_color_buffer_float')||ext.has('EXT_color_buffer_half_float'),TY=hdr?T.HalfFloatType:T.UnsignedByteType;
const cam=new T.OrthographicCamera(-1,1,1,-1,0,1),sc=new T.Scene(),g=new T.BufferGeometry();
g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));g.setAttribute('uv',new T.Float32BufferAttribute([0,0,2,0,0,2],2));
const tri=new T.Mesh(g);tri.frustumCulled=false;sc.add(tri);
const passe=(un,f,o={})=>new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:un,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;'+f,...o});
const jouer=(m,rt)=>{tri.material=m;gl.setRenderTarget(rt);gl.render(sc,cam)};
const cible=(w,h,o={})=>new T.WebGLRenderTarget(Math.max(1,w|0),Math.max(1,h|0),{type:TY,depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,...o});
let main=null,B=[],ray=null,W=0,H=0,ms=4,vu=0,interdit=0;
const NB=mobile?5:6;
function taille(w,h){if(w===W&&h===H&&main)return;W=w;H=h;main?.dispose();ray?.dispose();B.forEach(b=>{b[0].dispose();b[1]?.dispose()});
 main=cible(w,h,{depthBuffer:true,samples:ms});if(!vu){/* certains téléphones refusent l'anticrénelage en haute dynamique */vu=1;gl.setRenderTarget(main);const c=gl.getContext();if(c.checkFramebufferStatus(c.FRAMEBUFFER)!==c.FRAMEBUFFER_COMPLETE&&ms){main.dispose();interdit=1;ms=0;main=cible(w,h,{depthBuffer:true,samples:0})}gl.setRenderTarget(null)}B=[];for(let i=0,a=w,b=h;i<NB;i++){a=Math.ceil(a/2);b=Math.ceil(b/2);B.push([cible(a,b),i<NB-1?cible(a,b):null])}ray=cible(w/4,h/4)}
const bas=passe({m:{value:null},p:{value:new T.Vector2()},un:{value:0}},`uniform sampler2D m;uniform vec2 p;uniform float un;vec3 S(float x,float y){vec3 c=texture2D(m,u+p*vec2(x,y)).rgb;if(un>.5){c=c.r+c.g+c.b<1e4?min(c,vec3(14.)):vec3(0.);}return c;}
void main(){vec3 a=S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.),b=S(-2.,0.)+S(2.,0.)+S(0.,-2.)+S(0.,2.),d=S(-2.,-2.)+S(2.,-2.)+S(-2.,2.)+S(2.,2.),e=S(0.,0.);gl_FragColor=vec4(max(a*.125+b*.0625+d*.03125+e*.125,0.),1.);}`);
const haut=passe({m:{value:null},n:{value:null},p:{value:new T.Vector2()},k:{value:.6}},`uniform sampler2D m,n;uniform vec2 p;uniform float k;vec3 S(float x,float y){return texture2D(m,u+p*vec2(x,y)).rgb;}
void main(){vec3 c=S(0.,0.)*4.+(S(-1.,0.)+S(1.,0.)+S(0.,-1.)+S(0.,1.))*2.+S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.);gl_FragColor=vec4(mix(texture2D(n,u).rgb,c/16.,k),1.);}`);
const rais=passe({m:{value:null},s:{value:new T.Vector2()},r:{value:1},t:{value:0}},`uniform sampler2D m;uniform vec2 s;uniform float r,t;void main(){vec2 d=(s-u)/${mobile?18:28}.;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5+t);vec2 q=u+d*j;vec3 c=vec3(0.);float w=1.;for(int i=0;i<${mobile?18:28};i++){vec2 e=(q-s)*vec2(r,1.);vec3 a=texture2D(m,q).rgb;float l=max(a.r,max(a.g,a.b));c+=min(a,vec3(3.))*smoothstep(.75,2.2,l)*w*exp(-dot(e,e)*3.);w*=.965;q+=d;}gl_FragColor=vec4(c/${mobile?18:28}.,1.);}`);
/* étalonnage final : ombres, tons, saturation, vignette, grain */
const Z={halo:.17,rais:1,expo:1,sat:1.08,contraste:.3,vig:.5,grain:.028,ombres:new T.Vector3(0,.004,.014),hautes:new T.Vector3(1.03,1,.95)};
const fin=passe({m:{value:null},b:{value:null},y:{value:null},fb:{value:0},fr:{value:0},ex:{value:1},sa:{value:1},co:{value:0},vi:{value:0},gr:{value:0},t:{value:0},om:{value:Z.ombres},ha:{value:Z.hautes},s:{value:new T.Vector3()},r:{value:1}},`uniform sampler2D m,b,y;uniform float fb,fr,ex,sa,co,vi,gr,t,r;uniform vec3 om,ha,s;
vec3 epaule(vec3 x){const float a=.52;return mix(x,a+(1.-a)*(1.-exp(-(x-a)/(1.-a))),step(a,x));}
void main(){vec2 c=u-.5;float d=dot(c*vec2(min(r,1.)*.6+.4,1.),c*vec2(min(r,1.)*.6+.4,1.));vec2 k=c*d*.009;vec3 o=vec3(texture2D(m,u+k).r,texture2D(m,u).g,texture2D(m,u-k).b);if(!(o.r+o.g+o.b<1e5))o=vec3(0.);vec3 h=texture2D(b,u).rgb;o=mix(o,h,fb);
 {vec2 e=1.6/vec2(textureSize(y,0));vec3 z=texture2D(y,u).rgb*.2;z+=(texture2D(y,u+e*vec2(1.,.35)).rgb+texture2D(y,u-e*vec2(1.,.35)).rgb+texture2D(y,u+e*vec2(-.35,1.)).rgb+texture2D(y,u-e*vec2(-.35,1.)).rgb)*.13;z+=(texture2D(y,u+e*vec2(1.7,-1.6)).rgb+texture2D(y,u-e*vec2(1.7,-1.6)).rgb+texture2D(y,u+e*vec2(1.6,1.7)).rgb+texture2D(y,u-e*vec2(1.6,1.7)).rgb)*.07;o+=min(z,vec3(1.6))*fr*s.z;}
 vec2 e=(u-s.xy);vec2 f=.5-(u-.5)*1.35,g=.5-(u-.5)*.62;vec3 fl=max(texture2D(b,f).rgb-1.,0.)*vec3(.5,.8,1.)+max(texture2D(b,g).rgb-1.,0.)*vec3(1.,.55,.3);o+=min(fl,1.)*.035*s.z*(1.-smoothstep(.2,.75,length(c)));
 o*=ex;float l=max(o.r,max(o.g,o.b));o=mix(o,vec3(l),smoothstep(1.2,9.,l)*.55);o=epaule(o);float q=dot(o,vec3(.2126,.7152,.0722));o=max(mix(vec3(q),o,sa),0.);o+=om*(1.-q)*(1.-q);o*=mix(vec3(1.),ha,q);
 o=mix(o*12.92,1.055*pow(max(o,vec3(.0031308)),vec3(.41666))-.055,step(.0031308,o));o=mix(o,o*o*(3.-2.*o),co);o*=1.-vi*smoothstep(.12,.62,d);o+=(fract(sin(dot(gl_FragCoord.xy+t*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*gr;gl_FragColor=vec4(o,1.);}`);
let nv=2,t=0;
return{hdr,passe,jouer,cible,Z,taille,get cible_(){return main},get niveau(){return nv},set niveau(v){nv=v;const m=interdit?0:v>1?4:v?2:0;if(m!==ms){ms=m;const a=W,b=H;W=0;if(a)taille(a,b)}},
 debut(){gl.setRenderTarget(main);gl.clear()},
 /* s : position du soleil à l'écran (0..1) et force ; vers : null = écran */
 fin(s,vers=null){t=(t+.137)%1;let src=main.texture,w=W,h=H;for(let i=0;i<NB;i++){bas.uniforms.m.value=src;bas.uniforms.p.value.set(1/w,1/h);bas.uniforms.un.value=i?0:1;jouer(bas,B[i][0]);src=B[i][0].texture;w=B[i][0].width;h=B[i][0].height}
  const fr=s&&s.z>.01&&nv>0;if(fr){rais.uniforms.m.value=B[1][0].texture;rais.uniforms.s.value.set(s.x,s.y);rais.uniforms.r.value=W/H;rais.uniforms.t.value=t;jouer(rais,ray)}
  let q=B[NB-1][0];for(let i=NB-2;i>=0;i--){haut.uniforms.m.value=q.texture;haut.uniforms.n.value=B[i][0].texture;haut.uniforms.p.value.set(1/q.width,1/q.height);haut.uniforms.k.value=.66;jouer(haut,B[i][1]);q=B[i][1]}
  const f=fin.uniforms;f.m.value=main.texture;f.b.value=q.texture;f.y.value=ray.texture;f.fb.value=Z.halo;f.fr.value=fr?Z.rais:0;f.s.value.set(s?s.x:.5,s?s.y:.5,fr?s.z:0);f.ex.value=Z.expo;f.sa.value=Z.sat;f.co.value=Z.contraste;f.vi.value=Z.vig;f.gr.value=Z.grain;f.t.value=t;f.r.value=W/H;jouer(fin,vers)}}};
/* texture en couches à partir d'une planche */
window.couches=function(img,cols,taille,liste,alpha){const T=THREE,N=taille,D=new Uint8Array(N*N*4*liste.length),c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});
 const lire=(I,i,q)=>{const s=I.width/q;x.clearRect(0,0,N,N);x.drawImage(I,i%q*s,(i/q|0)*s,s,s,0,0,N,N);return x.getImageData(0,0,N,N).data};
 liste.forEach((i,k)=>{const a=lire(img,i,cols),b=alpha&&(alpha.img?lire(alpha.img,i,cols):lire(img,i+alpha.plus,cols)),o=k*N*N*4;/* de bas en haut */for(let y=0;y<N;y++)for(let v=0;v<N;v++){const p=((N-1-y)*N+v)*4,d=o+(y*N+v)*4;D[d]=a[p];D[d+1]=a[p+1];D[d+2]=a[p+2];D[d+3]=b?b[p]:255}});
 const t=new T.DataArrayTexture(D,N,N,liste.length);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t};
