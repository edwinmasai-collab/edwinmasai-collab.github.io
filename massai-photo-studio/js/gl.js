/* Marekebisho ya rangi na mwanga kwenye GPU (WebGL): hayaharibu picha ya asili */
'use strict';
const ADJ = [['exp', 'Mwangaza (exposure)'], ['con', 'Contrast'], ['high', 'Sehemu angavu'], ['shadows', 'Vivuli'], ['whites', 'Nyeupe'], ['blacks', 'Nyeusi'], ['temp', 'Joto la rangi'], ['tint', 'Tint'], ['vib', 'Uhai wa rangi'], ['sat', 'Ujazo wa rangi'], ['hue', 'Badili rangi (hue)'], ['clarity', 'Uwazi (clarity)'], ['sharp', 'Ukali'], ['blur', 'Ukungu (blur)'], ['fade', 'Ufifi wa filamu'], ['vig', 'Giza la kingo'], ['grain', 'Chembe za filamu']];
const GLA = (() => {
  let gl, P, cv, U = {}, maxT;
  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}';
  const FS = `precision highp float;varying vec2 v;uniform sampler2D t,b,l;uniform vec2 px;uniform float exp_,con,high,shadows,whites,blacks,temp,tint,vib,sat,hue,clarity,sharp,fade,vig,grain,split,tk,useL;uniform vec3 tc;
  float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
  float R(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec4 s=texture2D(t,v);vec3 c=s.a>0.?s.rgb/s.a:s.rgb;vec4 bb=texture2D(b,v);vec3 bl=bb.a>0.?bb.rgb/bb.a:c;
   if(sharp>0.){vec3 n=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec2 o=i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1);vec4 q=texture2D(t,v+o*px);n+=q.rgb;w+=q.a;}if(w>0.)c+=(L(c)-L(n/w))*sharp*2.2;}
   c+=(L(c)-L(bl))*clarity*.9*(1.-abs(L(c)*2.-1.)*.5);
   c*=pow(2.,exp_*1.6);
   float y=L(bl)*pow(2.,exp_*1.6);
   c+=shadows*.38*pow(clamp(1.-y,0.,1.),2.5)*(.25+c);
   c+=high*.42*pow(clamp(y,0.,1.),2.)*(high>0.?(1.-c*.6):c);
   c=c*(1.+whites*.3)+blacks*.2*(1.-clamp(c,0.,1.));
   c=(c-.5)*(con>0.?1.+con*1.3:1.+con*.75)+.5;
   c*=vec3(1.+temp*.24,1.+temp*.02-tint*.12,1.-temp*.26);c.r*=1.+tint*.05;c.b*=1.+tint*.05;
   if(hue!=0.){float a=hue*3.14159265;vec3 k=vec3(.57735);c=c*cos(a)+cross(k,c)*sin(a)+k*dot(k,c)*(1.-cos(a));}
   float g=L(c);float m=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
   c=mix(vec3(g),c,1.+sat+(vib>0.?vib*(1.-clamp(m*1.3,0.,1.)):vib));
   if(tk>0.){float q=L(c);vec3 z=q<.5?mix(vec3(0.),tc,q*2.):mix(tc,vec3(1.),q*2.-1.);c=mix(c,z,tk);}
   if(split>0.){float q=clamp(L(c),0.,1.);c+=mix(vec3(-.03,.035,.07),vec3(.075,.025,-.05),q)*split;}
   c=mix(c,c*.78+.13,fade);
   if(useL>.5){c=clamp(c,0.,1.);c=vec3(texture2D(l,vec2(c.r*.996+.002,.5)).r,texture2D(l,vec2(c.g*.996+.002,.5)).g,texture2D(l,vec2(c.b*.996+.002,.5)).b);}
   if(vig!=0.){float d=distance(v,vec2(.5))*1.42;c*=1.-vig*smoothstep(.35,1.05,d)*.95;}
   if(grain>0.){vec2 q=floor(v/px/max(1.,1./(px.x*1800.)));c+=(R(q)-.5)*grain*.32*(1.-abs(g-.5));}
   c=clamp(c,0.,1.);gl_FragColor=vec4(c*s.a,s.a);}`;
  function init() {
    cv = document.createElement('canvas'); gl = cv.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true }); if (!gl) throw new Error('GPU (WebGL) haipatikani kwenye kifaa hiki');
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; });
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    U = new Proxy({}, { get: (o, k) => o[k] !== undefined ? o[k] : o[k] = gl.getUniformLocation(P, k) }); maxT = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  }
  function tex(u, src, T) { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, T); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); }
  const blurCache = new WeakMap();
  function softC(c) { if (blurCache.has(c)) return blurCache.get(c); const s = fitC(c, 420), b = mkc(s.width, s.height), x = ctx(b); x.filter = `blur(${Math.max(3, s.width / 48)}px)`; x.drawImage(s, 0, 0); blurCache.set(c, b); return b; }
  return {
    isNoop: a => !a || !Object.keys(a).some(k => a[k] && k !== 'dateText' && k !== 'look' && !(k === 'curve' && !curveOn(a[k]))),
    clearCache(c) { blurCache.delete(c); },
    render(src, a) { // hurejesha canvas mpya
      if (this.isNoop(a)) return src; if (!gl) init();
      let s = src; if (Math.max(s.width, s.height) > maxT) s = fitC(s, maxT);
      if (a.blur) { const b = mkc(s.width, s.height), x = ctx(b); x.filter = `blur(${a.blur * Math.max(s.width, s.height) / 1000}px)`; x.drawImage(s, 0, 0); s = b; }
      if (cv.width !== s.width || cv.height !== s.height) { cv.width = s.width; cv.height = s.height; } gl.viewport(0, 0, cv.width, cv.height);
      const T = [gl.createTexture(), gl.createTexture(), gl.createTexture()]; tex(0, s, T[0]); tex(1, a.clarity || a.shadows || a.high ? softC(s) : s, T[1]);
      const lc = mkc(256, 1), lx = ctx(lc), li = lx.createImageData(256, 1), cu = curveOn(a.curve) ? a.curve : null; if (cu) { const f = ['r', 'g', 'b'].map(k => curveLut(cu[k])), m = curveLut(cu.m); for (let i = 0; i < 256; i++) { for (let q = 0; q < 3; q++) li.data[i * 4 + q] = m[f[q][i]]; li.data[i * 4 + 3] = 255; } } lx.putImageData(li, 0, 0); tex(2, lc, T[2]);
      gl.uniform1i(U.t, 0); gl.uniform1i(U.b, 1); gl.uniform1i(U.l, 2); gl.uniform2f(U.px, 1 / s.width, 1 / s.height); gl.uniform1f(U.useL, cu ? 1 : 0);
      for (const k of ['con', 'high', 'shadows', 'whites', 'blacks', 'temp', 'tint', 'vib', 'sat', 'hue', 'clarity', 'sharp', 'fade', 'vig', 'grain']) gl.uniform1f(U[k], (a[k] || 0) / 100);
      gl.uniform1f(U.exp_, (a.exp || 0) / 100); gl.uniform1f(U.split, a.split || 0); gl.uniform1f(U.tk, a.tintK || 0); const tc = a.tint2 || [0, 0, 0]; gl.uniform3f(U.tc, tc[0] / 255, tc[1] / 255, tc[2] / 255);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); T.forEach(t => gl.deleteTexture(t));
      const o = mkc(s.width, s.height); ctx(o).drawImage(cv, 0, 0); return a.leak || a.vhs || a.date ? lookExtras(o, a) : o;
    }
  };
})();
/* curves: pointi [[x,y],...] 0..255, laini ya monotone */
const curveDef = () => ({ m: [[0, 0], [255, 255]], r: [[0, 0], [255, 255]], g: [[0, 0], [255, 255]], b: [[0, 0], [255, 255]] });
const curveOn = c => !!c && ['m', 'r', 'g', 'b'].some(k => c[k].length > 2 || c[k][0][0] !== 0 || c[k][0][1] !== 0 || c[k][1][0] !== 255 || c[k][1][1] !== 255);
function curveLut(p) {
  const n = p.length, o = new Uint8ClampedArray(256), d = [], m = []; for (let i = 0; i < n - 1; i++) d[i] = (p[i + 1][1] - p[i][1]) / Math.max(1, p[i + 1][0] - p[i][0]);
  m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
  for (let x = 0, i = 0; x < 256; x++) { if (x <= p[0][0]) { o[x] = p[0][1]; continue; } if (x >= p[n - 1][0]) { o[x] = p[n - 1][1]; continue; } while (x > p[i + 1][0]) i++; const w = p[i + 1][0] - p[i][0], t = (x - p[i][0]) / w, a = t * t, b = a * t; o[x] = (2 * b - 3 * a + 1) * p[i][1] + (b - 2 * a + t) * w * m[i] + (-2 * b + 3 * a) * p[i + 1][1] + (b - a) * w * m[i + 1]; } return o;
}
