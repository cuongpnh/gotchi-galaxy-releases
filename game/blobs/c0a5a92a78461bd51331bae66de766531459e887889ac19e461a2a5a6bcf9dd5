import"./rolldown-runtime-CncSBvoW.js";var[e,t]=[112,108],n=9.85,r=Math.PI/20,[i,a]=[Math.cos(r),Math.sin(r)];function see(r,o,s,c,l){let[u,d]=[[0,0,0],[0,0,0]];return s.forEach((e,t)=>{let n=l[e];for(let e=0;e<3;e++)u[e]+=c[t]*(n[e]*r[0]+n[4+e]*r[1]+n[8+e]*r[2]+n[12+e]),d[e]+=c[t]*(n[e]*o[0]+n[4+e]*o[1]+n[8+e]*o[2])}),{x:e/2+u[0],y:t/2+n-((u[1]-36)*i-u[2]*a),near:u[2]*i+u[1]*a,faces:(d[2]*i+d[1]*a)/Math.hypot(...d)}}function unposed(r){let[o,s,c,l,u,d,p,m,h]=[r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]],[g,_,v]=[u*h-d*m,d*p-l*h,l*m-u*p],y=1/(o*g+s*_+c*v),b=[g,c*m-s*h,s*d-c*u,_,o*h-c*p,c*l-o*d,v,s*p-o*m,o*u-s*l].map(e=>e*y);return(o,s,c)=>{let l=t/2+n-s-.5,u=c-36*a,d=[o+.5-e/2-r[12],l*i+u*a+36-r[13],u*i-l*a-r[14]];return[0,3,6].map(e=>b[e]*d[0]+b[e+1]*d[1]+b[e+2]*d[2])}}var f=e=>Number.isInteger(e)?`${e}.`:`${e}`,o={head:1,nose:2,hat:3,brim:4,pom:5,tuft:6,earL:7,earR:8,trunk:9,pawL:11,eyeL:12,pawR:13,footL:14,footR:15,sleeveR:16,sleeveL:17,eyeR:18,tail:20,leaf:26,fan:37},isFan=e=>e>=o.fan&&e<o.fan+3,isTail=e=>e===o.tail||isFan(e),s=.4,c=`precision highp float; precision highp int;
#define FAR ${f(100)}
bool fan(float g){ return g>=${f(o.fan)}&&g<${f(o.fan+3)}; }
bool tail(float g){ return g==${f(o.tail)}||fan(g); }
float deepOf(vec2 v){ return (v.x*255.+v.y)/255.*2.*FAR-FAR; }
/* how much nearer a paw (x) or an arm (y) counts against what lets them out */
bool skull(float g){ return g>0.&&g<9.||g==12.||g==18.; }
float nearer(float g,vec2 reach){ return g==${f(o.pawL)}||g==${f(o.pawR)}?reach.x:g==${f(o.sleeveL)}||g==${f(o.sleeveR)}?reach.y:0.; }
float ranked(float g,float slot,float r){ return slot>0.?r/10.:g==${f(o.pawL)}||g==${f(o.pawR)}?${f(s)}:0.; }
vec2 deepTo(float z){ float e=clamp((z+FAR)/(2.*FAR),0.,1.)*255.; return vec2(floor(e)/255.,fract(e)); }
`,modelVertex=r=>`${c}
uniform mat4 B[48]; uniform float push; uniform vec2 pom; uniform float slot; uniform float inkFrom; uniform vec4 box; uniform vec2 tall; uniform vec3 flare[16];
in vec3 position; in vec3 nor; in vec4 bi; in vec4 bw; in vec4 ia; in vec4 ib; in vec4 lay; in float hid;
${r?`in vec3 position2; in vec3 nor2; in vec4 lay2; uniform float mid;`:``}
out vec3 vN; out vec4 vL; flat out vec4 vA; flat out vec4 vB; out float vZ; out float vH; out float vS; out float vY; out float vUp;
void main(){
  vec3 p=${r?`mix(position,position2,mid)`:`position`}/64.; ivec4 k=ivec4(bi+.5);
  if(tall.x>tall.y&&(slot>0.||ib.y==${f(o.trunk)})){ float s=clamp((tall.x-p.y)/(tall.x-tall.y),0.,1.)*${f(15)}; int j=min(int(s),14); vec3 k=mix(flare[j],flare[j+1],s-float(j)); p.x*=k.x; p.z*=p.z>0.?k.y:k.z; }
  mat4 M=B[k.x]*bw.x+B[k.y]*bw.y+B[k.z]*bw.z+B[k.w]*bw.w;
  vec3 w=(M*vec4(p,1.)).xyz; if(ib.y==${f(o.pom)}&&slot==0.) w.xy+=pom;
  vN=mat3(M)*${r?`mix(nor,nor2,mid)`:`nor`}; vL=${r?`mix(lay,lay2,mid)`:`lay`}/20.; vA=ia+inkFrom; vB=ib; vB.x+=inkFrom;
  if(slot>0.) vB.y+=slot; vH=slot>0.?0.:hid; vS=position.x; vY=position.y/64.; vec3 up=B[0][1].xyz; vUp=dot(w-B[0][3].xyz,up)/dot(up,up);
  vZ=w.z*${f(i)}+w.y*${f(a)}-push; float rank=vZ+ranked(ib.y,slot,ib.z);
  vec2 q=vec2(w.x+${f(e/2)},${f(t/2+n)}-((w.y-${f(36)})*${f(i)}-w.z*${f(a)}));
  gl_Position=vec4((q.x-box.x)/box.z*2.-1.,1.-(q.y-box.y)/box.w*2.,-rank/(2.*FAR),1.);
}`,l=[.2213,.8048,.5533],u=`${c}
uniform float slot; uniform float hem; uniform float chin; uniform int gone; uniform vec2 arms; uniform sampler2D under; uniform sampler2D what; uniform float back; uniform vec2 reach;
in float vH; in float vS; in float vY; in float vUp; in vec3 vN; in vec4 vL; flat in vec4 vA; flat in vec4 vB; in float vZ; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
void main(){
  float own=vB.y==${f(o.eyeL)}&&vS>0.?${f(o.eyeR)}:vB.y; if(slot==0.&&own<31.5&&((gone>>int(own+.5))&1)==1) discard;
  if(hem!=0.&&((own==14.||own==15.)&&vUp>abs(hem)||own==9.&&vY<hem)) discard;
  if(vH>.5||(vS>0.?arms.x:arms.y)<.5) discard;
  bool t=back!=0.&&tail(floor(texelFetch(what,ivec2(gl_FragCoord.xy),0).z*255.+.5));
  if(t&&back>.5) discard;
  if(slot>0.&&!t){ vec4 q=texelFetch(under,ivec2(gl_FragCoord.xy),0); if(q.a>.5){ float g=floor(texelFetch(what,ivec2(gl_FragCoord.xy),0).z*255.+.5); if(deepOf(q.xy)+(reach.x>0.?nearer(g,reach):0.)+(chin>0.&&abs(vS)>${f(576)}&&skull(g)?chin:0.)>vZ) discard; } }
  float r=vA.x,part=vB.y; if(vL.x>0.) r=vA.y; if(vL.y>0.) r=vA.z; if(vL.z>0.) r=vA.w; if(vL.w>0.) r=vB.x;
  float l=dot(normalize(vN),vec3(${l.join(`,`)}));
  o0=vec4(r/255.,l*.5+.5,part/255.,vY<${f(24)}||slot==0.&&abs(vS)>${f(864)}?.8+.2*normalize(vN).x:.55); o1=vec4(deepTo(vZ+ranked(vB.y,slot,vB.z)),vB.w/255.,1.);
}`,d=`in vec3 position; void main(){ gl_Position=vec4(position.xy,0.,1.); }`,p=-.04,m=`${c}
uniform sampler2D a,b,a2,b2; uniform float front; uniform vec3 leg; uniform ivec2 dim; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
void main(){
  ivec2 p=ivec2(gl_FragCoord.xy)*4,most=dim*4; vec4 v[16]; float z[16],joint[16]; int n=0;
  for(int i=0;i<16;i++){ ivec2 q=p+ivec2(i&3,i>>2); v[i]=texelFetch(a2,q,0); vec4 w; if(v[i].a>.5) w=texelFetch(b2,q,0); else { v[i]=texelFetch(a,q,0); w=texelFetch(b,q,0); } z[i]=deepOf(w.xy); joint[i]=w.z; if(v[i].a>.5) n++; }
  /* covered, read softly past the edges of the pixel: sixteen yes or no samples alone gave a flat side lone pixels */
  float c=0.; for(int i=0;i<64;i++){ ivec2 k=ivec2(i&7,i>>3),q=p-2+k; vec2 w=4.-abs(vec2(k)-3.5)+.5; if(q.x>=0&&q.y>=0&&q.x<most.x&&q.y<most.y&&(texelFetch(a,q,0).a>.5||texelFetch(a2,q,0).a>.5)) c+=w.x*w.y; }
  if(n<3||c<200.){ o0=vec4(0.); o1=vec4(0.); return; }
  /* (of two as many the lower number: the first one met was the arm at one side and the trunk at the other, and a pet had two unlike armpits) */
  float part=-1.; int best=0; for(int i=0;i<16;i++){ if(v[i].a<.5) continue; int m=0; for(int j=0;j<16;j++) if(v[j].a>.5&&abs(v[j].z-v[i].z)<.001) m++; if(m>best||m==best&&v[i].z<part-.001){best=m;part=v[i].z;} }
  float r=0.,bone=0.; best=0; for(int i=0;i<16;i++){ if(v[i].a<.5||abs(v[i].z-part)>.001) continue; int m=0; for(int j=0;j<16;j++) if(v[j].a>.5&&abs(v[j].z-part)<.001&&abs(v[j].x-v[i].x)<.001) m++; if(m>best){best=m;r=v[i].x;bone=joint[i];} }
  float l=0.,d=0.,k=0.,nx=0.,ny=0.; for(int i=0;i<16;i++) if(v[i].a>.5&&abs(v[i].z-part)<.001){ l+=v[i].y*2.-1.; d+=z[i]; if(v[i].a>.59) nx+=v[i].a,ny+=1.; k+=1.; } nx=ny>=k*.5?nx/ny:.55; l/=k; d/=k;
  float g=floor(part*255.+.5),t;
  if(g>=${f(40)}) t=l>.70?0.:l>.02?1.:2.;
  else { float th=g==1.?(front>.5?-.30:${f(p)}):g==3.?-.10:g==4.?-.2:g==9.?-.14:g==16.?-.2:g==5.?.05:-.35; if(front>.5){ if(g==17.) th=-.14; if(g==9.) th=-.45; if(g==14.||g==15.) th=-.6; }
    t=l>th&&!(((g==11.||g==17.)&&front<.5)||(g==14.&&front<1.5))?1.:2.; if(leg.z>0.&&(g==14.||g==15.)) t=d<(g==14.?leg.x:leg.y)-leg.z?2.:1.; }
  o0=vec4(r,t/3.,part,nx); o1=vec4(deepTo(d),bone,1.);
}`,h=.95,g=`${c}
uniform sampler2D a,b; uniform float cape; uniform float bare; uniform float armless; uniform float fist; uniform float lap; uniform ivec2 dim; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
/* a tail comes out over what hangs down the back, through its slit: the line between them is the tail's */
bool hung(float g){ return cape>0.&&g>=cape&&g<cape+${f(24)}; }
float G(ivec2 p){ if(p.x<0||p.y<0||p.x>=dim.x||p.y>=dim.y) return 0.; vec4 v=texelFetch(a,p,0); return v.a<.5?0.:floor(v.z*255.+.5); }
float Z(ivec2 p){ return deepOf(texelFetch(b,p,0).xy); }
bool cloth(float g){ return g==9.||g==16.||g==17.||g>=${f(40)}; }
/* the trunk and an arm are one coat over the armpit, and two things from there down: an arm and its paw have the line, wherever the trunk is not before them */
bool joined(float g,float h){ return g==9.&&(h==16.||h==17.)||h==9.&&(g==16.||g==17.); }
/* p is the left one of two cloths that fold against each other; the line is one of the two, the same one left and right (the owner, 2026-12-26: "nếp gấp ở tay khác nhau với bên trái") */
bool pair(ivec2 p){ ivec2 q=p+ivec2(1,0); float g=G(p),h=G(q); return h!=g&&h!=0.&&cloth(g)&&cloth(h)&&!joined(g,h)&&abs(Z(p)-Z(q))<=.9&&min(texelFetch(a,p,0).a,texelFetch(a,q,0).a)>.58&&texelFetch(a,p,0).a-texelFetch(a,q,0).a>${f(h)}*.2; }
float lean(ivec2 p){ return abs(texelFetch(a,p,0).a-.8); }
bool fold(ivec2 p){ ivec2 d=ivec2(1,0); return pair(p)&&lean(p)>=lean(p+d)||pair(p-d)&&lean(p)>lean(p-d); }
/* with no jumper on, its body goes on into its legs */
bool hip(float g,float h){ return g==9.&&h>=14.&&h<=15.||h==9.&&g>=14.&&g<=15.; }
/* two legs that touch, bare or in one pair of trousers, have a line between them however near they lie: always on the same one, but of a pet seen from the front, whose legs are as near, on both. On one it took its pixel off one leg alone, and a young pet stood on a wide foot and a narrow one (the owner, 2026-12-27: "dáng chân đứng trực diện chưa đẹp và bị lệch") */
bool legs(float g,float h){ float a=min(g,h),d=abs(g-h); return a==14.&&d==1.||a>=${f(40)}&&d==23.&&mod(a-${f(40)},${f(24)})==0.; }
bool low(ivec2 p){ return texelFetch(a,p,0).a>.58; }
/* an arm's line starts under the armpit, by how high that is on the trunk: told by the arm itself it began further down one edge of a swinging arm than the other, with lone pixels over it (the owner, 2026-12-27: "sao chỗ này có pixel dư vậy"). A forearm has it wherever it goes; of a bare pet that sits, its trunk sunk between its shoulders, that alone tells (on it the line went up to the shoulder) */
bool under(ivec2 trunk,ivec2 arm){ float j=floor(texelFetch(b,arm,0).z*255.+.5); return j==5.||j==9.||!(lap>0.&&bare>.5)&&(low(trunk)||j==4.||j==8.); }
/* between a bare arm or leg and cloth there is always a line, and it is the cloth's: drawn on the limb it took a pixel off either side, and an arm in a dress was two thirds of the bare one (the owner, 2026-12-27: "bàn tay bị teo lại") */
bool limb(float g){ return g==11.||g>=13.&&g<=17.; }
/* an arm that hangs beside its trunk is about as near as that is, now a hair more and now a hair less: told by that alone, the line under it went from the one to the other and back (the owner, 2026-12-27: "Pixel dư 2 bên hông nè"). It is the trunk's all along, in the arm's own line colour: on the arm it took a pixel off it wherever that swung before the belly (the owner, 2026-12-27: "cánh tay bị lõm vô với bị dư pixel"), and a panda's black arm had a pale edge. A leg under an arm is as its trunk is: with the line now on the one and now on the arm, a young pet's hip was a row of loose dots */
bool rump(float g){ return g==9.||g==14.||g==15.; }
bool arm(float g){ return g==11.||g==13.||g==16.||g==17.; }
/* a bare arm beside a top of another cloth, up to its shoulder */
bool armhole(float g,float h){ return armless>.5&&h==9.&&(g==11.||g==13.||g==16.||g==17.); }
/* what lies against the underside of a head, no more than so much nearer: its own trunk, the cloth on it, or a shoulder (by which of the two was nearer the line under Chirpy's chin was in bits) */
bool chinned(float g,float h,float d){ return h==1.&&(g==9.||g>=${f(40)}?d<=${f(15)}:arm(g)&&d<=${f(3)}); }
bool face(float g){ return g==2.||g==12.||g==18.; }
/* a round edge that just reaches into the next row has one pixel there, standing alone on a flat run: no hand draws it, so that pixel goes with what is round it (the owner, 2026-12-27: "Quá nhiều pixel cứng và dư"). A point (a quill, a stalk) has nothing beside its foot, and stays */
float kind(ivec2 p){ float g=G(p); return g==0.||g>=${f(40)}?g:g+256.*floor(texelFetch(a,p,0).x*255.+.5); }
/* (one that stands out in colour alone, a rib of a hat's band or a dark hair on a chin, keeps its place by any line: gone inwards it left a hole in the line, and what was beside it went out and took the line in) */
bool rim(ivec2 p){ return G(p+ivec2(0,1))==0.||G(p-ivec2(0,1))==0.||G(p+ivec2(1,0))==0.||G(p-ivec2(1,0))==0.; }
bool brink(ivec2 p){ float g=G(p); return G(p+ivec2(0,1))!=g||G(p-ivec2(0,1))!=g||G(p+ivec2(1,0))!=g||G(p-ivec2(1,0))!=g; }
/* what is under a head is one thing to it, arm, trunk or cloth: a pixel of its chin that hung down where the one meets the other stayed, and the line under it had a step */
bool low(float g){ return g==9.||g==11.||g==13.||g==16.||g==17.||g>=${f(40)}; }
bool like(ivec2 p,float o,float g){ return kind(p)==o||g==1.&&low(o>=256.?mod(o,256.):o)&&low(G(p)); }
ivec2 from(ivec2 p){ float k=kind(p); if(k==0.||G(p)==2.) return p;
  float g=G(p); for(int i=0;i<4;i++){ ivec2 d=i==0?ivec2(0,1):i==1?ivec2(0,-1):i==2?ivec2(1,0):ivec2(-1,0),e=d.yx; float o=kind(p+d); if(o!=k&&(o==0.||g<${f(40)}&&(G(p+d)==g?!brink(p)&&!brink(p+d):!rim(p)&&!rim(p+d)))&&like(p+e,o,g)&&like(p-e,o,g)&&kind(p-d)!=o&&kind(p-d+e)!=o&&kind(p-d-e)!=o) return p+d;
    /* so do two under a foot, on a run that goes on by two or more at either side: a heel set down stood on them */
    if(o==0.&&(g==14.||g==15.)) for(int j=-1;j<2;j+=2){ ivec2 n=e*j; if(G(p+n)==g&&G(p+n+d)==0.&&G(p+n*2)==0.&&G(p-n)==0.&&G(p-d-n)!=0.&&G(p-d-n*2)!=0.&&G(p-d+n*2)!=0.&&G(p-d+n*3)!=0.) return p+d; }
    /* nor is a corner of its body square: a small round one takes up its whole pixel. What is trimmed above (one, or two under a foot) is not there any more: left in the count, the run it stood on kept its corners */
    if(o==0.&&g<${f(40)}&&g!=3.&&g!=4.) for(int j=-1;j<2;j+=2){ ivec2 n=e*j; if(G(p+n)!=0.) continue; bool sq=G(p-n+d)==0.&&G(p-d+n)==0.; int a=0,b=0,foot=g==14.||g==15.?2:1; for(int m=1;m<4;m++) sq=sq&&G(p-n*m)!=0.&&G(p-d*m)!=0.; for(int m=2;m<foot+4;m++) a+=G(p-n*m+d)==0.?0:1; for(int m=2;m<5;m++) b+=G(p-d*m+n)==0.?0:1; if(sq&&a<=foot&&b<=foot) return p+d; } }
  return p; }
/* a few pixels of shade on their own, on a trunk or a limb, are no shade: a dash on a knee, a dot beside a hand */
bool speck(ivec2 p){ int n=0; for(int y=-2;y<3;y++) for(int x=-2;x<3;x++){ ivec2 q=p+ivec2(x,y); float g=G(q); if((g==9.||limb(g))&&floor(texelFetch(a,q,0).y*3.+.5)==2.) n++; } return n<5; }
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy),p=from(at); vec4 v=p.x<0||p.y<0||p.x>=dim.x||p.y>=dim.y?vec4(0.):texelFetch(a,p,0); if(v.a<.5){ o0=vec4(0.); o1=vec4(0.); return; }
  float g=G(p),z=Z(p),tone=floor(v.y*3.+.5),ink=v.x; bool ln=false; ivec2 D[4]=ivec2[4](ivec2(0,1),ivec2(0,-1),ivec2(1,0),ivec2(-1,0));
  for(int i=0;i<4;i++){ ivec2 q=from(at+D[i]); float h=G(q); if(h==0.||tail(g)&&hung(h)) ln=true; else if(tail(h)&&hung(g)) continue;
    /* two of a fan lie so near each other that neither is before the other all along: the line is always on the same one */
    else if(fan(g)&&fan(h)){ if(h!=g&&mod(g-h+3.,3.)==1.) ln=true; }
    /* where they come out of its back there is one too, on its back, though the two lie as near */
    else if(fan(h)&&g==9.){ if(z>Z(q)-2.) ln=true; } else if(fan(g)&&h==9.){ if(z>=Z(q)+2.) ln=true; }
    /* a fist closed round what it holds up is a thing of its own before its arm */
    else if(fist>.5&&g==11.&&h==17.) ln=true;
    /* a pet that sits has its legs before its trunk: the line round them is theirs */
    else if(lap>0.&&hip(g,h)){ if(g!=9.) ln=true; }
    else if(limb(g)&&h>=${f(40)}||armhole(g,h)) continue; else if(limb(h)&&g>=${f(40)}||armhole(h,g)) ln=true;
    else if(legs(g,h)&&abs(z-Z(q))<=.5){ if(g<h||abs(z-Z(q))<=.12) ln=true; }
    /* (a hat lies on its brim, and a brim on the brow: no line) */
    /* the line between a head and the collar or shoulders under it is the head's all along: by which of the two is nearer it went up and down by a pixel */
    else if(chinned(g,h,z-Z(q))&&D[i].y>=0) continue; else if(chinned(h,g,Z(q)-z)){ if(D[i].x==0?D[i].y<0:G(p-ivec2(0,1))==1.&&G(p-ivec2(0,2))==1.) ln=true; }
    else if(h!=g&&!(g+h==7.&&(g==3.||g==4.))&&!(g+h==5.&&(g==1.||g==4.))&&!face(g)&&!face(h)&&!(bare>.5&&hip(g,h))&&!(joined(g,h)&&!(g==9.?under(p,q):under(q,p)))&&!(g==11.&&h==17.)&&!(g==13.&&h==16.)&&!(g==17.&&h==11.)&&!(g==16.&&h==13.)){ if(rump(h)&&arm(g)) continue; if(rump(g)&&arm(h)){ ln=true; ink=texelFetch(a,q,0).x; } else if(z>Z(q)+(g>=${f(40)}||h>=${f(40)}?.9:h==9.&&g==1.?-.4:.4)) ln=true; } }
  if(fold(p)) ln=true;
  if(tone==2.&&(g==9.||limb(g))&&speck(p)) tone=1.;
  if(!ln&&(g==9.||g>=${f(40)})&&G(p+ivec2(0,1))==1.) tone=2.;
  o0=vec4(ln?ink:v.x,(ln?3.:tone)/255.,v.z,1.); o1=vec4(texelFetch(b,p,0).xyz,1.);
}`;export{a as _,o as a,p as c,isTail as d,modelVertex as f,n as g,i as h,u as i,m as l,e as m,l as n,s as o,t as p,g as r,d as s,h as t,isFan as u,see as v,unposed as y};