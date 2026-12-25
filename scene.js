// The night pitch behind the page: one fragment shader, no library.
// scene.view = where the camera is; scene.shot = the penalty at the far goal.
const scene={view:{x:0,y:2,z:-10,tilt:0,ox:0,oy:0,bx:2,bz:6,r:.9,dim:0,warm:0},shot:{x:0,y:0,z:0,spin:0,keep:0,dive:0},mouse:[0,0],lights:0,ok:false};
{
const canvas=document.getElementById('scene'),gl=canvas.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
const vs=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const fs=`#version 300 es
precision highp float;out vec4 o;
uniform vec2 R,M,O;uniform float T,P,L,D,W,A,G;uniform vec3 C;uniform vec4 B;uniform vec2 K;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float ln(float d,float w,float e){return 1.-smoothstep(w,w+e,abs(d));}
// closest approach of the view ray to a segment: x = distance, y = depth
vec2 sg(vec3 ro,vec3 rd,vec3 a,vec3 b){vec3 u=b-a,w=ro-a;float q=dot(rd,u),c=dot(u,u),d=dot(rd,w),e=dot(u,w),n=max(c-q*q,1e-5);float s=clamp((e-q*d)/n,0.,1.);float t=max(q*s-d,0.);return vec2(length(w+rd*t-u*s),t);}
vec3 haze(vec3 d){float a=atan(d.x,d.z);float f=fb(vec2(a*2.2+T*.018,d.y*5.-T*.03)+fb(vec2(a*3.,d.y*4.+T*.04))*1.3);
 float hz=exp(-max(d.y,0.)*3.4);vec3 g=mix(vec3(.98,.66,.2),vec3(1.,.83,.5),f);
 return vec3(.010,.009,.008)+g*(hz*(.10+.42*f*f)*(1.+W*1.25)+smoothstep(.42,.95,f)*.34*exp(-max(d.y,0.)*1.3))*L;}
void main(){
 vec2 uv=(2.*gl_FragCoord.xy-R)/R.y-O;vec3 rd=normalize(vec3(uv.x+M.x*.05,uv.y+M.y*.03,1.55));
 float c=cos(P),s=sin(P);rd=vec3(rd.x,rd.y*c-rd.z*s,rd.y*s+rd.z*c);
 vec3 col=haze(rd);
 for(int i=0;i<4;i++){vec3 q=vec3(i%2==0?-40.:40.,23.,i<2?38.:112.)-C;float k=max(dot(rd,normalize(q)),0.);float on=smoothstep(float(i)*.16,float(i)*.16+.3,L);
  if(q.z>0.)col+=vec3(1.,.86,.58)*(pow(k,2600.)*3.+pow(k,190.)*.34+pow(k,18.)*.07)*on*(1.-D*1.1);}
 {vec2 g=vec2(atan(rd.x,rd.z)*26.,rd.y*26.-T*.10),id=floor(g);float r=h1(id);vec2 f=fract(g)-.5-(vec2(h1(id+7.),h1(id+3.))-.5)*.7;col+=vec3(1.,.8,.45)*step(.83,r)*exp(-dot(f,f)*260.)*(.35+.65*sin(T*.7+r*40.)*.5+.3)*L*.8;}
 if(rd.y<-.0008){float t=-C.y/rd.y;vec3 p=C+rd*t;vec2 e=max(fwidth(p.xz),vec2(.003));
  float st=smoothstep(-.12,.12,sin(p.z*.5984));float gr=ns(p.xz*vec2(26.,9.))*exp(-t*.12);
  vec3 g=mix(vec3(.013,.012,.010),vec3(.034,.030,.022),st)*(.75+.6*gr);
  float x=abs(p.x),z=min(p.z,105.-p.z),in1=step(x,34.1)*step(-.1,z);float w=.07;vec2 ee=e*1.1+.004;
  float l=ln(x-34.,w,ee.x)+ln(z,w,ee.y)+ln(p.z-52.5,w,ee.y);
  float cr=length(vec2(p.x,p.z-52.5));l+=ln(cr-9.15,w,max(ee.x,ee.y*.6))+1.-smoothstep(.2,.2+ee.y,cr);
  l+=ln(z-16.5,w,ee.y)*step(x,20.2)+ln(x-20.16,w,ee.x)*step(z,16.5)+ln(z-5.5,w,ee.y)*step(x,9.2)+ln(x-9.16,w,ee.x)*step(z,5.5);
  float pa=length(vec2(p.x,z-11.));l+=ln(pa-9.15,w,max(ee.x,ee.y*.6))*step(16.5,z)+1.-smoothstep(.12,.12+ee.y,pa);
  float pool=.35+.65*exp(-pow(length(vec2(p.x-B.x,p.z-B.z))/13.,2.));
  g*=1.+3.6*pool*L;g+=vec3(1.,.95,.84)*min(l,1.)*in1*(.16+.6*pool)*L;
  vec3 rf=haze(normalize(vec3(rd.x,-rd.y,rd.z)));g+=rf*.13;
  vec2 q=p.xz-B.xz;float sh=exp(-dot(q,q)/(B.w*B.w*1.15));g*=1.-.9*sh*smoothstep(B.w*3.,B.w*.9,B.y);
  float fg=1.-exp(-t*.021);float dr=fb(p.xz*.09+vec2(T*.05,-T*.03));fg=clamp(fg+dr*dr*.42*smoothstep(4.,30.,t),0.,1.);
  col=mix(g,haze(normalize(vec3(rd.x,.0008,rd.z))),fg);}
 if(G>.5){float nz=(106.7-C.z)/rd.z;vec3 p=C+rd*nz;vec2 e=fwidth(p.xy);
  if(abs(p.x)<3.66&&p.y>0.&&p.y<2.44){vec2 f=abs(fract(p.xy/.24)-.5)*.24;float n=max(ln(.12-f.x,.006,e.x*1.4),ln(.12-f.y,.006,e.y*1.4));col+=vec3(1.,.92,.74)*n*.20*L;}
  float px=2.4/R.y;vec3 a=vec3(-3.66,0,105),b=vec3(-3.66,2.44,105),c1=vec3(3.66,2.44,105),d=vec3(3.66,0,105);
  vec2 q=sg(C,rd,a,b),r=sg(C,rd,b,c1);if(r.x<q.x)q=r;r=sg(C,rd,c1,d);if(r.x<q.x)q=r;
  col+=vec3(1.,.8,.4)*exp(-q.x*7.)*.13*L;col=mix(col,vec3(.98,.95,.88)*(.65+.35*L),1.-smoothstep(.055,.055+q.y*px,q.x));
  // keeper
  float kx=K.x,le=K.y;vec3 f0=vec3(kx*.55,0.,104.7),up=normalize(vec3(sin(le),cos(le),0.)),sd=vec3(up.y,-up.x,0.);vec3 hp=f0+up*.85,ch=f0+up*1.42;
  #define LIMB(A1,B1,RR,CC) {vec2 q=sg(C,rd,A1,B1);float m=1.-smoothstep(RR,RR+q.y*px,q.x);col=mix(col,(CC)*(.62+.38*smoothstep(RR,0.,q.x)),m);}
  LIMB(hp-sd*.13,f0-sd*.24,.085,vec3(.10,.09,.08))LIMB(hp+sd*.13,f0+sd*.24,.085,vec3(.10,.09,.08))
  LIMB(ch-sd*.2,ch-sd*.62+up*.42,.072,vec3(.80,.60,.23))LIMB(ch+sd*.2,ch+sd*.62+up*.42,.072,vec3(.80,.60,.23))
  LIMB(ch-sd*.64+up*.44,ch-sd*.68+up*.5,.095,vec3(.95))LIMB(ch+sd*.64+up*.44,ch+sd*.68+up*.5,.095,vec3(.95))
  LIMB(hp,ch-up*.05,.215,vec3(.93,.72,.30))LIMB(ch+up*.36,ch+up*.40,.135,vec3(.33,.20,.13))}
 {vec3 q=C-B.xyz;float b=dot(q,rd),cc=dot(q,q)-B.w*B.w,h=b*b-cc;float d=sqrt(max(dot(q,q)-b*b,0.)),t=-b-sqrt(max(h,0.));
  float ed=1.-smoothstep(B.w-max(-b,0.)*2.2/R.y,B.w,d);
  if(b<0.)col+=vec3(1.,.74,.32)*exp(-max(d-B.w,0.)/B.w*3.6)*.16*L;
  if(b<0.&&ed>0.){vec3 n=normalize(q+rd*t);float ca=cos(A),sa=sin(A);vec3 m=vec3(n.x,n.y*ca+n.z*sa,-n.y*sa+n.z*ca);m=vec3(m.x*.94+m.y*.342,-m.x*.342+m.y*.94,m.z);m=abs(m);
   const float f=1.618034,g=.618034;float d5=max(max(m.y+f*m.z,m.x+f*m.y),f*m.x+m.z)/1.902113;
   float v[10];v[0]=m.x+m.y+m.z;v[1]=v[0]-2.*min(m.x,min(m.y,m.z));v[2]=g*m.x+f*m.z;v[3]=f*m.z-g*m.x;v[4]=g*m.z+f*m.y;v[5]=f*m.y-g*m.z;v[6]=f*m.x+g*m.y;v[7]=f*m.x-g*m.y;v[8]=-9.;v[9]=-9.;
   float h1a=-9.,h2a=-9.;for(int i=0;i<8;i++){if(v[i]>h1a){h2a=h1a;h1a=v[i];}else if(v[i]>h2a)h2a=v[i];}h1a/=1.732051;h2a/=1.732051;
   float aa=1.6*max(-b,1.)/(R.y*B.w);float pe=smoothstep(-aa,aa,d5-.9835*h1a);float seam=max(1.-smoothstep(.007,.011+aa,h1a-h2a),1.-smoothstep(.004,.008+aa,abs(d5-.9835*h1a)));
   vec3 al=mix(vec3(.90,.87,.80),vec3(.022,.019,.015),pe);al*=1.-.6*seam*(1.-pe);
   vec3 l1=normalize(vec3(.62,.72,-.62)),l2=normalize(vec3(-.8,.45,.55));float di=max(dot(n,l1),0.),rim=pow(1.-max(dot(n,-rd),0.),3.);
   vec3 k=al*(vec3(1.,.95,.86)*di*1.35+vec3(.95,.62,.22)*max(dot(n,l2),0.)*.8+.13+.09*max(-n.y,0.));
   k+=vec3(1.,.93,.8)*pow(max(dot(reflect(rd,n),l1),0.),42.)*.5+vec3(1.,.76,.36)*rim*(.35+.6*max(n.y+.3,0.));k*=mix(.05,1.,L)*mix(1.,.45,smoothstep(-.4,-1.,n.y));col=mix(col,k,ed);}}
 vec2 v=gl_FragCoord.xy/R-.5;col*=1.-dot(v,v)*.85;col*=1.-D;col=col/(1.+col*.32);col=pow(max(col,0.),vec3(.80));
 col+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)/150.;o=vec4(col,1.);}`;
if(gl){
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.log('shader',gl.getShaderInfoLog(x));return x};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
 if(gl.getProgramParameter(pr,gl.LINK_STATUS)){
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  const u={};for(const n of 'RMOTPLDWAGCBK')u[n]=gl.getUniformLocation(pr,n);
  let res=Math.min(devicePixelRatio||1,1.5)*.8,slow=0,quick=0,last=0,roll=0,pz=null;scene.ok=true;
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();scene.ok=false});
  scene.draw=now=>{if(!scene.ok)return;const dt=now-last;last=now;
   // keep it smooth: draw fewer pixels on slower machines
   if(!scene.fixed&&dt<400){if(dt>24){if(++slow>14&&res>.34){res*=.82;slow=0}}else slow=Math.max(0,slow-.5)}
   const w=Math.max(2,Math.round(canvas.clientWidth*res)),h=Math.max(2,Math.round(canvas.clientHeight*res));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
   const v=scene.view,s=scene.shot,bz=v.z+v.bz+s.z;if(pz!==null)roll+=(bz-pz)/v.r;pz=bz;
   gl.uniform2f(u.R,w,h);gl.uniform2f(u.M,...scene.mouse);gl.uniform2f(u.O,v.ox,v.oy);gl.uniform1f(u.T,scene.still?20:now/1000%4000);gl.uniform1f(u.P,v.tilt);gl.uniform1f(u.L,scene.lights);gl.uniform1f(u.D,v.dim);gl.uniform1f(u.W,v.warm);gl.uniform1f(u.A,(roll+s.spin)%6.283185);gl.uniform1f(u.G,v.z>62?1:0);
   gl.uniform3f(u.C,v.x,v.y,v.z);gl.uniform4f(u.B,v.x+v.bx+s.x,v.r+s.y,bz,v.r);gl.uniform2f(u.K,s.keep,s.dive);gl.drawArrays(gl.TRIANGLES,0,3)}}
}}
