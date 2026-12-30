// Everything is seen through a cheap camera: warm glow, soft edges, a little tape noise, and tracking tears when something is near.
const Tape = (R => {
  const T = THREE, rt = new T.WebGLRenderTarget(640, 480, { type: T.HalfFloatType, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true });
  const u = { t: { value: rt.texture }, px: { value: new T.Vector2(640, 480) }, time: { value: 0 }, tear: { value: 0 }, ex: { value: 1 }, still: { value: 0 } };
  const m = new T.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `
    varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float time,tear,ex,still;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    vec3 glow;
    vec3 raw(vec2 q){vec2 e=q-vec2(.5,.52);float l=clamp(dot(e,e)*7.-.75,0.,1.)*2.3;vec3 c=min(textureLod(t,clamp(q,.001,.999),l).rgb,vec3(30.))*ex;return c;}
    vec3 get(vec2 q){vec3 c=raw(q);c+=glow;c*=1.5;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
    float Y(vec3 c){return dot(c,vec3(.299,.587,.114));}
    vec2 IQ(vec3 c){return vec2(dot(c,vec3(.596,-.274,-.322)),dot(c,vec3(.211,-.523,.312)));}
    void main(){
      vec3 g=vec3(0.);for(int i=0;i<3;i++){vec3 b=min(textureLod(t,clamp(v,.01,.99),3.5+float(i)*1.3).rgb,vec3(12.))*ex;g+=max(b-.42,0.)*(.30-float(i)*.05);}glow=g*vec3(1.05,1.,.92);
      vec2 q=v;float ln=floor(q.y*px.y),fr=floor(time*24.),mv=1.-still;
      q.x+=(h(vec2(ln,fr))-.5)*(.0003+tear*.009)*mv;
      q.x+=sin(q.y*9.+time*1.7)*.0003*mv;
      float band=fract(time*.11)*1.4-.2,b=smoothstep(.05,0.,abs(q.y-band));q.x+=b*(.002+tear*.03)*mv*(h(vec2(ln*.31,fr))-.2);
      float hs=smoothstep(.028,0.,q.y);q.x+=hs*(.003+tear*.03*h(vec2(fr,ln)))*mv;
      if(tear>.35){float k=h(vec2(floor(q.y*14.),floor(time*9.)));q.x+=step(.8,k)*(tear-.3)*.12*mv;}
      float o=1./px.x;vec3 c0=get(q);float y=Y(c0);
      y+=(y-.5*(Y(get(q+vec2(o*1.5,0.)))+Y(get(q-vec2(o*1.5,0.)))))*.45;
      vec2 iq=vec2(0.);float w=0.;for(int i=0;i<6;i++){float f=float(i)*1.5-1.5,g=1.-float(i)*.11;iq+=IQ(get(q-vec2(o*f+o*1.5*tear*4.,0.)))*g;w+=g;}iq/=w;
      iq*=.98;y=mix(y,smoothstep(-.04,1.03,y),.55);
      float n=h(vec2(ln,floor(q.x*px.x*.5))+fr*1.37);y+=(n-.5)*(.022+tear*.12+b*.02*mv+hs*tear*.12);
      float dr=step(.9994-tear*.003,h(vec2(ln*3.1,floor(time*12.))))*step(.6,h(vec2(floor(q.x*9.),ln+fr)));y+=dr*.13*mv*(1.-y);
      vec3 c=vec3(y+.956*iq.x+.621*iq.y,y-.272*iq.x-.647*iq.y,y-1.106*iq.x+1.703*iq.y);
      c=mix(c,c*vec3(1.04,.995,.95)+vec3(.006,.008,.012)*(1.-y),.85);
      c*=.97+.03*step(.5,fract((ln+mod(fr,2.)*mv)*.5));
      vec2 e=v-.5;c*=1.-dot(e,e)*.85;gl_FragColor=vec4(c,1.);}` });
  const sc = new T.Scene(), cm = new T.Camera(); sc.add(new T.Mesh(new T.PlaneGeometry(2, 2), m)); sc.children[0].frustumCulled = false;
  return { u, size(w, h) { const H = h > w ? 820 : 600, W = Math.round(H * w / h); rt.setSize(W, H); u.px.value.set(W, H); },
    render(s, c, t, tear = 0, over) { u.time.value = t % 1000; u.tear.value = tear; u.ex.value = R.toneMappingExposure; R.setRenderTarget(rt); R.render(s, c); if (over) { R.autoClear = false; R.clearDepth(); R.render(over.s, over.c); R.autoClear = true; } R.setRenderTarget(null); R.render(sc, cm); } };
});
