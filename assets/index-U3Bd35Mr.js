var Gt=Object.defineProperty;var qt=(d,t,e)=>t in d?Gt(d,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):d[t]=e;var h=(d,t,e)=>qt(d,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(n){if(n.ep)return;n.ep=!0;const o=e(n);fetch(n.href,o)}})();let w=null,bt=!1;function Ot(){var d;if(!w){w=document.createElement("div"),w.className="about-backdrop",w.innerHTML=`
      <div class="about-dialog" role="dialog" aria-modal="true" aria-labelledby="aboutTitle">
        <div class="about-head">
          <div>
            <h2 id="aboutTitle">About · 5G NR WebAssembly Lab</h2>
            <div class="scope-meta">100% client-side 5G NR PHY, RFSim &amp; Standalone (SA) + Mini-5GC</div>
          </div>
          <button id="aboutCloseBtn" class="preset" aria-label="Close">✕ Close</button>
        </div>
        <div class="about-body">
          <p>
            This browser laboratory runs a full 3GPP 5G NR physical layer, RF channel simulator, and Standalone
            base station / UE stack compiled to WebAssembly SIMD128 with an in-browser TypeScript Mini-5GC
            (AMF, AUSF/UDM, SMF, UPF Hairpin, Virtual DN).
          </p>
          <p class="about-notice">
            <strong>Third-Party License Notice:</strong> The compiled 5G NR WebAssembly binaries are derived from
            <strong>OpenAirInterface™ 5G NR</strong> software and are distributed under the
            <strong>Collaborative Standards Software License v1.0 (CSSL)</strong> — a modified Apache 2.0 license
            (<a href="https://openairinterface.org/oai-cssl/" target="_blank" rel="noopener noreferrer">openairinterface.org/oai-cssl</a>).
          </p>
          <pre id="aboutLicensePre" class="about-license-pre">Loading license text...</pre>
        </div>
      </div>
    `,document.body.appendChild(w);const t=()=>{w&&(w.style.display="none")};(d=w.querySelector("#aboutCloseBtn"))==null||d.addEventListener("click",t),w.addEventListener("click",e=>{e.target===w&&t()}),window.addEventListener("keydown",e=>{e.key==="Escape"&&w&&w.style.display!=="none"&&t()})}if(w.style.display="flex",!bt){bt=!0;const t=w.querySelector("#aboutLicensePre");fetch(new URL("./LICENSE-CSSL.txt",window.location.href).href).then(e=>e.ok?e.text():Promise.reject(new Error(`HTTP ${e.status}`))).then(e=>{t&&(t.textContent=e)}).catch(()=>{t&&(t.textContent=`Collaborative Standards Software License v1.0 (CSSL)
Modified Apache 2.0 License for OpenAirInterface 5G NR.
Full text: https://openairinterface.org/oai-cssl/`)})}}function _(d){const t=Math.min(window.devicePixelRatio||1,2),e=d.getBoundingClientRect(),s=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height)),o=Math.round(s*t),r=Math.round(n*t);return(d.width!==o||d.height!==r)&&(d.width=o,d.height=r),{w:s,h:n,dpr:t}}function K(d,t,e,s,n,o,r,a,i){const p=o-t-e,c=r-s-n;d.strokeStyle="rgba(23, 27, 30, 0.10)",d.lineWidth=1,d.beginPath();for(let l=0;l<=a;l++){const u=Math.round(t+p*l/a)+.5;d.moveTo(u,s),d.lineTo(u,s+c)}for(let l=0;l<=i;l++){const u=Math.round(s+c*l/i)+.5;d.moveTo(t,u),d.lineTo(t+p,u)}d.stroke()}class Ht{constructor(t,e){h(this,"glCanvas");h(this,"overlayCanvas");h(this,"gl",null);h(this,"program",null);h(this,"vbo",null);h(this,"uScaleLoc",null);h(this,"uColorLoc",null);h(this,"uPointSizeLoc",null);h(this,"staging",new Float32Array(4096*2));this.glCanvas=t,this.overlayCanvas=e,this.initWebGL()}initWebGL(){const t=this.glCanvas.getContext("webgl2",{antialias:!1,alpha:!0,preserveDrawingBuffer:!1});if(!t)return;const e=`#version 300 es
      in vec2 a_pos;
      uniform vec2 u_scale;
      uniform float u_ptSize;
      void main() {
        gl_Position = vec4(a_pos * u_scale, 0.0, 1.0);
        gl_PointSize = u_ptSize;
      }`,s=`#version 300 es
      precision mediump float;
      uniform vec4 u_color;
      out vec4 outColor;
      void main() {
        vec2 c = gl_PointCoord - vec2(0.5);
        float r2 = dot(c, c);
        if (r2 > 0.25) discard;
        float alpha = smoothstep(0.25, 0.04, r2) * u_color.a;
        outColor = vec4(u_color.rgb, alpha);
      }`,n=(c,l)=>{const u=t.createShader(c);return u?(t.shaderSource(u,l),t.compileShader(u),t.getShaderParameter(u,t.COMPILE_STATUS)?u:(t.deleteShader(u),null)):null},o=n(t.VERTEX_SHADER,e),r=n(t.FRAGMENT_SHADER,s);if(!o||!r)return;const a=t.createProgram();if(!a||(t.attachShader(a,o),t.attachShader(a,r),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS)))return;const i=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,this.staging.byteLength,t.DYNAMIC_DRAW);const p=t.getAttribLocation(a,"a_pos");t.enableVertexAttribArray(p),t.vertexAttribPointer(p,2,t.FLOAT,!1,0,0),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),this.gl=t,this.program=a,this.vbo=i,this.uScaleLoc=t.getUniformLocation(a,"u_scale"),this.uColorLoc=t.getUniformLocation(a,"u_color"),this.uPointSizeLoc=t.getUniformLocation(a,"u_ptSize")}render(t){const e=t.constellation,s=Math.min(e.length>>1,4096);let n=0;for(let S=0;S<s;S++){const D=e[2*S],U=e[2*S+1];n+=D*D+U*U}const r=Math.max(10,Math.sqrt(n/Math.max(1,s)))*2.15,{w:a,h:i,dpr:p}=_(this.glCanvas);_(this.overlayCanvas);const c=a/i;if(this.gl&&this.program&&this.vbo){const S=this.gl;S.viewport(0,0,this.glCanvas.width,this.glCanvas.height),S.clearColor(1,.992,.973,1),S.clear(S.COLOR_BUFFER_BIT);for(let y=0;y<s;y++)this.staging[2*y]=e[2*y]/r,this.staging[2*y+1]=e[2*y+1]/r;S.useProgram(this.program),S.bindBuffer(S.ARRAY_BUFFER,this.vbo),S.bufferSubData(S.ARRAY_BUFFER,0,this.staging.subarray(0,s*2));const D=c>1?.9/c:.9,U=c>1?.9:.9*c;S.uniform2f(this.uScaleLoc,D,U),t.lastCrcOk?S.uniform4f(this.uColorLoc,.118,.294,.322,.72):S.uniform4f(this.uColorLoc,.725,.11,.11,.72);const m=(t.qm>=8?2.4:t.qm>=6?2.8:3.4)*p;S.uniform1f(this.uPointSizeLoc,m),S.drawArrays(S.POINTS,0,s)}const l=this.overlayCanvas.getContext("2d");if(!l)return;l.setTransform(p,0,0,p,0,0),l.clearRect(0,0,a,i);const u=a*.5,b=i*.5,x=Math.min(a,i)*.45;l.strokeStyle="rgba(23, 27, 30, 0.22)",l.lineWidth=1,l.beginPath(),l.moveTo(u-x,b),l.lineTo(u+x,b),l.moveTo(u,b-x),l.lineTo(u,b+x),l.stroke(),l.strokeStyle="rgba(23, 27, 30, 0.14)",l.setLineDash([4,4]),l.beginPath(),l.arc(u,b,x/2.15,0,Math.PI*2),l.stroke(),l.setLineDash([]);const L=t.qm===2?2:t.qm===4?4:t.qm===6?8:16,C=t.qm===2?Math.SQRT2:t.qm===4?Math.sqrt(10):t.qm===6?Math.sqrt(42):Math.sqrt(170),v=x/(2.15*C)*2;l.strokeStyle="rgba(155, 82, 44, 0.65)",l.lineWidth=1;const g=(L-1)*.5,f=L>=16?2:3.5;l.beginPath();for(let S=0;S<L;S++)for(let D=0;D<L;D++){const U=u+(S-g)*v,m=b-(D-g)*v;l.moveTo(U-f,m),l.lineTo(U+f,m),l.moveTo(U,m-f),l.lineTo(U,m+f)}if(l.stroke(),!this.gl){l.fillStyle=t.lastCrcOk?"rgba(34, 211, 238, 0.55)":"rgba(248, 113, 113, 0.55)";for(let S=0;S<s;S++){const D=u+e[2*S]/r*x,U=b-e[2*S+1]/r*x;l.fillRect(D-1,U-1,2,2)}}l.fillStyle="#6e777d",l.font="10px ui-monospace, monospace",l.fillText("I",u+x-8,b-5),l.fillText("Q",u+5,b-x+10);const P=t.qm===2?"QPSK":t.qm===4?"16-QAM":t.qm===6?"64-QAM":"256-QAM";l.fillStyle=t.lastCrcOk?"#15803d":"#b91c1c",l.fillText(`${P} · ${s} REs · EVM ${t.evmPct.toFixed(1)}%`,8,14)}}class Wt{constructor(t){h(this,"canvas");h(this,"peakHold",null);this.canvas=t}resetPeak(){this.peakHold=null}render(t){const e=t.spectrumDb,s=e.length;if(s===0)return;if(!this.peakHold||this.peakHold.length!==s)this.peakHold=new Float32Array(e);else for(let m=0;m<s;m++)this.peakHold[m]=Math.max(this.peakHold[m]-.15,e[m]);const{w:n,h:o,dpr:r}=_(this.canvas),a=this.canvas.getContext("2d");if(!a)return;a.setTransform(r,0,0,r,0,0),a.clearRect(0,0,n,o);const i=40,p=10,c=18,l=24,u=n-i-p,b=o-c-l,x=5,L=68;K(a,i,p,c,l,n,o,8,5);const C=m=>{const y=Math.max(0,Math.min(1,(m-x)/(L-x)));return c+b*(1-y)},v=t.nRb*12/s,g=i+u*(.5-v*.5),f=u*v;a.fillStyle="rgba(30, 75, 82, 0.06)",a.fillRect(g,c,f,b);const P=Math.round(i+u*.5)+.5;a.strokeStyle="rgba(23, 27, 30, 0.24)",a.setLineDash([3,3]),a.beginPath(),a.moveTo(P,c),a.lineTo(P,c+b),a.stroke(),a.setLineDash([]),a.strokeStyle="rgba(155, 82, 44, 0.55)",a.lineWidth=1,a.beginPath();for(let m=0;m<s;m++){const y=i+m/(s-1)*u,E=C(this.peakHold[m]);m===0?a.moveTo(y,E):a.lineTo(y,E)}a.stroke(),a.beginPath();for(let m=0;m<s;m++){const y=i+m/(s-1)*u,E=C(e[m]);m===0?a.moveTo(y,E):a.lineTo(y,E)}a.lineTo(i+u,c+b),a.lineTo(i,c+b),a.closePath();const S=a.createLinearGradient(0,c,0,c+b);S.addColorStop(0,"rgba(34, 211, 238, 0.35)"),S.addColorStop(1,"rgba(34, 211, 238, 0.02)"),a.fillStyle=S,a.fill(),a.strokeStyle="#22d3ee",a.lineWidth=1.4,a.beginPath();for(let m=0;m<s;m++){const y=i+m/(s-1)*u,E=C(e[m]);m===0?a.moveTo(y,E):a.lineTo(y,E)}a.stroke();const D=15*(1<<t.mu),U=s*D/1e3;a.fillStyle="#8b9bb4",a.font="10px ui-monospace, monospace";for(let m=0;m<=5;m++){const y=L-(L-x)*m/5;a.fillText(`${y.toFixed(0)}dB`,4,c+b*m/5+3)}a.fillText(`${(-U/2).toFixed(2)} MHz`,i,o-7),a.fillText("0 MHz",i+u*.5-16,o-7),a.fillText(`+${(U/2).toFixed(2)} MHz`,i+u-56,o-7),a.fillStyle="#cbd5e1",a.fillText(`Occ: ${t.nRb} PRB (${(t.nRb*12*D/1e3).toFixed(2)} MHz) · ${s}-FFT`,i+4,12)}}class Kt{constructor(t){h(this,"canvas");this.canvas=t}render(t){const e=t.chMagDb,s=t.chPhase,n=e.length;if(n===0)return;const{w:o,h:r,dpr:a}=_(this.canvas),i=this.canvas.getContext("2d");if(!i)return;i.setTransform(a,0,0,a,0,0),i.clearRect(0,0,o,r);const p=40,c=30,l=18,u=24,b=o-p-c,x=r-l-u;K(i,p,c,l,u,o,r,6,4);let L=0;for(let g=0;g<n;g++)L+=e[g];L/=n;const C=L-24,v=L+12;i.strokeStyle="rgba(167, 139, 250, 0.55)",i.lineWidth=1.1,i.beginPath();for(let g=0;g<n;g++){const f=p+g/Math.max(1,n-1)*b,P=l+x*(.5-s[g]/(2*Math.PI));g===0||Math.abs(s[g]-s[g-1])>Math.PI?i.moveTo(f,P):i.lineTo(f,P)}i.stroke(),i.strokeStyle="#10b981",i.lineWidth=1.6,i.beginPath();for(let g=0;g<n;g++){const f=p+g/Math.max(1,n-1)*b,P=Math.max(0,Math.min(1,(e[g]-C)/(v-C))),S=l+x*(1-P);g===0?i.moveTo(f,S):i.lineTo(f,S)}i.stroke(),i.fillStyle="#8b9bb4",i.font="10px ui-monospace, monospace",i.fillText(`${v.toFixed(0)}dB`,4,l+4),i.fillText(`${L.toFixed(0)}dB`,4,l+x*.5+3),i.fillText(`${C.toFixed(0)}dB`,4,l+x+3),i.fillStyle="rgba(167, 139, 250, 0.8)",i.fillText("+π",p+b+5,l+4),i.fillText(" 0",p+b+5,l+x*.5+3),i.fillText("-π",p+b+5,l+x+3),i.fillStyle="#8b9bb4",i.fillText("SC 0",p,r-7),i.fillText(`SC ${n-1}`,p+b-36,r-7),i.fillStyle="#10b981",i.fillText("■ |H(f)| dB",p+4,12),i.fillStyle="#a78bfa",i.fillText("■ ∠H(f) rad",p+84,12)}}class Vt{constructor(t){h(this,"canvas");this.canvas=t}render(t){const e=t.iqTime,s=Math.min(e.length>>1,600);if(s===0)return;const{w:n,h:o,dpr:r}=_(this.canvas),a=this.canvas.getContext("2d");if(!a)return;a.setTransform(r,0,0,r,0,0),a.clearRect(0,0,n,o);const i=40,p=10,c=18,l=24,u=n-i-p,b=o-c-l;K(a,i,p,c,l,n,o,8,4);let x=64;for(let v=0;v<s*2;v++){const g=Math.abs(e[v]);g>x&&(x=g)}x*=1.15;const L=c+b*.5,C=b*.48/x;a.strokeStyle="rgba(245, 158, 11, 0.78)",a.lineWidth=1.1,a.beginPath();for(let v=0;v<s;v++){const g=i+v/(s-1)*u,f=L-e[2*v+1]*C;v===0?a.moveTo(g,f):a.lineTo(g,f)}a.stroke(),a.strokeStyle="rgba(34, 211, 238, 0.9)",a.lineWidth=1.2,a.beginPath();for(let v=0;v<s;v++){const g=i+v/(s-1)*u,f=L-e[2*v]*C;v===0?a.moveTo(g,f):a.lineTo(g,f)}a.stroke(),a.fillStyle="#8b9bb4",a.font="10px ui-monospace, monospace",a.fillText(`+${Math.round(x)}`,4,c+6),a.fillText("0",18,L+3),a.fillText(`-${Math.round(x)}`,4,c+b),a.fillText("0",i,o-7),a.fillText(`${s} samples (1 OFDM sym ≈ ${t.ofdmSymbolSize})`,i+u-185,o-7),a.fillStyle="#22d3ee",a.fillText("■ I(t)",i+4,12),a.fillStyle="#f59e0b",a.fillText("■ Q(t)",i+50,12)}}class Yt{constructor(t){h(this,"canvas");this.canvas=t}render(t){const e=t.llr,s=e.length;if(s===0)return;const{w:n,h:o,dpr:r}=_(this.canvas),a=this.canvas.getContext("2d");if(!a)return;a.setTransform(r,0,0,r,0,0),a.clearRect(0,0,n,o);const i=36,p=10,c=18,l=24,u=n-i-p,b=o-c-l;K(a,i,p,c,l,n,o,8,4);let x=32;for(let S=0;S<s;S++){const D=Math.abs(e[S]);D>x&&(x=D)}const L=Math.min(2048,Math.ceil(x/32)*32),C=64,v=new Uint32Array(C);let g=1;for(let S=0;S<s;S++){const D=(e[S]+L)/(2*L),U=Math.max(0,Math.min(C-1,Math.floor(D*C)));v[U]++,v[U]>g&&(g=v[U])}const f=u/C;for(let S=0;S<C;S++){const D=v[S]/g*(b-4),U=i+S*f,m=c+b-D;a.fillStyle=S<C/2?"rgba(245, 158, 11, 0.72)":"rgba(59, 130, 246, 0.78)",a.fillRect(U+.5,m,Math.max(1,f-1),D)}const P=i+u*.5;a.strokeStyle="rgba(239, 68, 68, 0.65)",a.setLineDash([3,3]),a.beginPath(),a.moveTo(P,c),a.lineTo(P,c+b),a.stroke(),a.setLineDash([]),a.fillStyle="#8b9bb4",a.font="10px ui-monospace, monospace",a.fillText(`-${L}`,i,o-7),a.fillText("0 (thresh)",P-24,o-7),a.fillText(`+${L}`,i+u-34,o-7),a.fillStyle="#cbd5e1",a.fillText(`LDPC Input LLRs (${s} bits) · Raw BER ${(t.rawBer*100).toFixed(2)}%`,i+4,12)}}class Xt{constructor(t){h(this,"canvas");this.canvas=t}render(t,e,s,n){const{w:o,h:r,dpr:a}=_(this.canvas),i=this.canvas.getContext("2d");if(!i)return;i.setTransform(a,0,0,a,0,0),i.clearRect(0,0,o,r);const p=42,c=36,l=20,u=26,b=o-p-c,x=r-l-u;let L,C;n&&n.end>n.start?(L=n.start,C=n.end):t.length>=2?(L=t[0].snrDb,C=t[t.length-1].snrDb,C<=L&&(C=L+10)):(L=Math.floor((e-8)/2)*2,C=L+16);const v=-3,g=0;K(i,p,c,l,u,o,r,8,3);const f=m=>p+(m-L)/Math.max(1,C-L)*b,P=m=>{const y=Math.max(.001,Math.min(1,m)),N=(Math.log10(y)-v)/(g-v);return l+x*(1-N)},S=f(e);if(S>=p-1&&S<=p+b+1){i.strokeStyle="rgba(34, 211, 238, 0.35)",i.setLineDash([4,4]),i.beginPath(),i.moveTo(S,l),i.lineTo(S,l+x),i.stroke(),i.setLineDash([]);const m=P(s);i.beginPath(),i.arc(S,m,4.5,0,Math.PI*2),s>0?(i.fillStyle="#22d3ee",i.fill()):(i.strokeStyle="#22d3ee",i.lineWidth=1.8,i.stroke())}if(t.length>0){i.strokeStyle="rgba(16, 185, 129, 0.65)",i.lineWidth=1.4,i.beginPath(),t.forEach((m,y)=>{const E=f(m.snrDb),N=l+x*(1-Math.max(0,Math.min(100,m.throughputPct))/100);y===0?i.moveTo(E,N):i.lineTo(E,N)}),i.stroke(),i.strokeStyle="#f59e0b",i.lineWidth=1.5,i.beginPath(),t.forEach((m,y)=>{const E=f(m.snrDb),N=P(m.ber);y===0?i.moveTo(E,N):i.lineTo(E,N)}),i.stroke(),i.strokeStyle="rgba(56, 189, 248, 0.55)",i.lineWidth=1.4,i.setLineDash([4,3]),i.beginPath(),t.forEach((m,y)=>{const E=f(m.snrDb),N=P(m.residualBler);y===0?i.moveTo(E,N):i.lineTo(E,N)}),i.stroke(),i.setLineDash([]),i.strokeStyle="#22d3ee",i.lineWidth=2.2,i.beginPath(),t.forEach((m,y)=>{const E=f(m.snrDb),N=P(m.bler);y===0?i.moveTo(E,N):i.lineTo(E,N)}),i.stroke();for(const m of t){const y=f(m.snrDb),E=P(m.bler);i.beginPath(),i.arc(y,E,2.8,0,Math.PI*2),m.bler>0?(i.fillStyle="#22d3ee",i.fill()):(i.strokeStyle="#22d3ee",i.lineWidth=1.3,i.stroke())}}else i.fillStyle="#64748b",i.font="11px ui-monospace, monospace",i.fillText('Click "Run BLER Sweep" to plot full SNR waterfall',p+12,l+x*.5);i.fillStyle="#8b9bb4",i.font="10px ui-monospace, monospace";const D=["10⁰","10⁻¹","10⁻²","10⁻³"];for(let m=0;m<D.length;m++)i.fillText(D[m],6,l+x*m/3+3);i.fillStyle="rgba(16, 185, 129, 0.85)",i.fillText("100%",p+b+4,l+3),i.fillText(" 50%",p+b+4,l+x*.5+3),i.fillText("  0%",p+b+4,l+x+3),i.fillStyle="#8b9bb4";const U=8;for(let m=0;m<=U;m++){const E=`${(L+(C-L)*m/U).toFixed(0)}dB`,N=p+b*m/U,Ft=m===0?0:m===U?-26:-12;i.fillText(E,N+Ft,r-8)}i.fillStyle="#22d3ee",i.fillText("■ BLER R0",p+4,13),i.fillStyle="rgba(56, 189, 248, 0.85)",i.fillText("╌ HARQ",p+66,13),i.fillStyle="#f59e0b",i.fillText("■ Raw BER",p+114,13),i.fillStyle="#10b981",i.fillText("■ TP% (R)",p+178,13)}}const nt=[{id:"25_0",label:"25 PRB · 5 MHz (15 kHz SCS, 512-FFT)",nRb:25,mu:0},{id:"24_1",label:"24 PRB · 10 MHz (30 kHz SCS, 512-FFT)",nRb:24,mu:1},{id:"51_1",label:"51 PRB · 20 MHz (30 kHz SCS, 1024-FFT)",nRb:51,mu:1},{id:"106_1",label:"106 PRB · 40 MHz (30 kHz SCS, 2048-FFT)",nRb:106,mu:1}],lt=[{id:0,label:"AWGN (Flat)"},{id:1,label:"3GPP TDL-A (30 ns)"},{id:2,label:"3GPP TDL-B (100 ns)"},{id:3,label:"3GPP TDL-C (300 ns)"}];function ft(d,t){return t===1?d<=4?"QPSK":d<=10?"16-QAM":d<=19?"64-QAM":"256-QAM":d<=9?"QPSK":d<=16?"16-QAM":"64-QAM"}function gt(d,t){const e=t===0?0:t===1?3:t===2?5:6,s=t>=2?2:0;return d<=4?{start:-4+e,end:Math.min(38,12+e+s)}:d<=10?{start:4+e,end:Math.min(38,20+e+s)}:d<=19?{start:10+e,end:Math.min(38,26+e+s)}:{start:18+e,end:Math.min(38,34+e+s)}}function Qt(d){return d===0?40:120}class Tt{constructor(t,e,s={}){h(this,"root");h(this,"dir");h(this,"callbacks");h(this,"worker",null);h(this,"booted",!1);h(this,"config");h(this,"isRunning",!1);h(this,"isSweeping",!1);h(this,"latestFrame",null);h(this,"blerPoints",[]);h(this,"sweepRange",null);h(this,"pendingRender",!1);h(this,"lastStatusCls","warn");h(this,"lastStatusText","Ready");h(this,"lastPerfText","— ms/slot");h(this,"logLines");h(this,"constScope");h(this,"specScope");h(this,"chScope");h(this,"iqScope");h(this,"llrScope");h(this,"blerScope");this.root=t,this.dir=e,this.callbacks=s,this.config={linkDir:e,nRb:25,mu:0,mcs:9,mcsTable:1,channelModel:0,snrDb:15,slotsPerTick:2,maxRounds:4},this.logLines=[`[UI] Ready (${e==="ul"?"nr_ulsim_web PUSCH":"nr_dlsim_web PDSCH"})...`],this.renderMarkup(),this.initScopes(),this.bindControls(),this.updateLabels()}$(t){return this.root.querySelector(t)}renderMarkup(){const t=this.dir==="ul",e=t?"PUSCH":"PDSCH",s=t?"gNB UL RX":"UE DL RX",n=t?"ul_ch_estimates":"dl_ch_estimates",o=t?"pusch_vars.ulsch_llrs":"phy_sim_pdsch_llr";this.root.innerHTML=`
      <!-- 1. Harmonized Compact Command Bar (same style as L2 & L3) -->
      <section class="sa-cmdbar card">
        <div class="sa-cmd-left">
          <button data-ref="btnPlay" class="primary" disabled>▶ Run</button>
          <button data-ref="btnSweep" class="accent" disabled>📉 BLER Sweep</button>
          <label class="cmd-inline-field">SNR <strong data-ref="snrVal">15.0 dB</strong>
            <input data-ref="snrSlider" type="range" min="-5" max="36" step="0.5" value="15" />
          </label>
          <label class="cmd-inline-field">MCS <strong data-ref="mcsVal">9 (16-QAM)</strong>
            <input data-ref="mcsSlider" type="range" min="0" max="27" step="1" value="9" />
          </label>
          <select data-ref="chSelect" class="sa-topo-sel" aria-label="Channel Model">
            ${lt.map(r=>`<option value="${r.id}">${r.label}</option>`).join("")}
          </select>
        </div>
        <div class="sa-cmd-metrics">
          <div class="sa-mini-kpi"><span>CRC</span><strong data-ref="kpiCrc">—</strong></div>
          <div class="sa-mini-kpi"><span>BLER</span><strong data-ref="kpiBler" class="cyan">—</strong></div>
          <div class="sa-mini-kpi"><span>Raw BER</span><strong data-ref="kpiBer" class="amber">—</strong></div>
          <div class="sa-mini-kpi"><span>Throughput</span><strong data-ref="kpiTp" class="pass">—</strong></div>
        </div>
      </section>

      <!-- 2. Harmonized 2x2 Primary Scope Grid (matching L2 & L3) -->
      <main class="scopes-grid rfsim-grid">
        <div class="scope-card">
          <div class="scope-header">
            <span class="scope-title">${e} Equalized Constellation</span>
            <span class="scope-meta">rxdataF_comp</span>
          </div>
          <div class="canvas-wrap">
            <canvas data-ref="constGl"></canvas>
            <canvas data-ref="constOverlay"></canvas>
          </div>
        </div>

        <div class="scope-card">
          <div class="scope-header">
            <span class="scope-title">${s} OFDM Power Spectrum</span>
            <span class="scope-meta">rxdataF (FFT)</span>
          </div>
          <div class="canvas-wrap">
            <canvas data-ref="specCanvas"></canvas>
          </div>
        </div>

        <div class="scope-card">
          <div class="scope-header">
            <span class="scope-title">${e} Channel Frequency Response</span>
            <span class="scope-meta">${n}</span>
          </div>
          <div class="canvas-wrap">
            <canvas data-ref="chCanvas"></canvas>
          </div>
        </div>

        <div class="scope-card">
          <div class="scope-header">
            <span class="scope-title">${e} BLER / BER vs SNR</span>
            <span data-ref="metaBler" class="scope-meta">Click BLER Sweep</span>
          </div>
          <div class="canvas-wrap">
            <canvas data-ref="blerCanvas"></canvas>
          </div>
        </div>
      </main>

      <!-- 3. Collapsible Advanced Options, Secondary Scopes & Console Log -->
      <details class="log-drawer" data-ref="advDrawer">
        <summary>More Options, Scopes &amp; Logs <span class="log-drawer-meta" data-ref="kpiMbps">— Mbps</span></summary>
        <div class="l1-adv-body">
          <div class="controls-grid">
            <div class="field">
              <label>Bandwidth / PRB</label>
              <select data-ref="bwSelect">
                ${nt.map(r=>`<option value="${r.id}">${r.label}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label>HARQ Rounds <strong data-ref="harqVal">4</strong></label>
              <input data-ref="harqSlider" type="range" min="1" max="4" step="1" value="4" />
            </div>
            <div class="field">
              <label>Slots / Tick <strong data-ref="batchVal">2</strong></label>
              <input data-ref="batchSlider" type="range" min="1" max="10" step="1" value="2" />
            </div>
          </div>
          <div class="actions-row">
            <button data-ref="btnStep" disabled>⏭ Step 1 Slot</button>
            <button data-ref="btnReset" disabled>↺ Reset Stats</button>
            <span class="spacer"></span>
            <span class="scope-meta" data-ref="kpiHarq">Round —</span>
            <span class="scope-meta" data-ref="kpiSlots">0 slots</span>
            <span class="scope-meta" data-ref="kpiBitErr">Pre-LDPC</span>
            <span class="scope-meta" data-ref="kpiMod">—</span>
            <span class="scope-meta" data-ref="kpiMcs">MCS —</span>
            <span class="scope-meta" data-ref="kpiTbs">—</span>
            <span class="scope-meta" data-ref="kpiRb">bits</span>
            <span class="scope-meta" data-ref="kpiEvm">EVM —</span>
            <span class="scope-meta" data-ref="kpiMs">— ms</span>
            <span class="scope-meta" data-ref="kpiFft">—</span>
          </div>
          <div class="scopes-grid rfsim-grid">
            <div class="scope-card">
              <div class="scope-header">
                <span class="scope-title">${s} Time-Domain I/Q Waveform</span>
                <span class="scope-meta">rxdata[0]</span>
              </div>
              <div class="canvas-wrap"><canvas data-ref="iqCanvas"></canvas></div>
            </div>
            <div class="scope-card">
              <div class="scope-header">
                <span class="scope-title">${e} Soft LLR Distribution (LDPC Input)</span>
                <span class="scope-meta">${o}</span>
              </div>
              <div class="canvas-wrap"><canvas data-ref="llrCanvas"></canvas></div>
            </div>
          </div>
          <div class="log-box" data-ref="logBox"></div>
        </div>
      </details>
    `,this.$('[data-ref="logBox"]').textContent=this.logLines.join(`
`),this.$('[data-ref="advDrawer"]').addEventListener("toggle",()=>this.requestRender())}initScopes(){this.constScope=new Ht(this.$('[data-ref="constGl"]'),this.$('[data-ref="constOverlay"]')),this.specScope=new Wt(this.$('[data-ref="specCanvas"]')),this.chScope=new Kt(this.$('[data-ref="chCanvas"]')),this.iqScope=new Vt(this.$('[data-ref="iqCanvas"]')),this.llrScope=new Yt(this.$('[data-ref="llrCanvas"]')),this.blerScope=new Xt(this.$('[data-ref="blerCanvas"]'))}send(t){var e;(e=this.worker)==null||e.postMessage(t)}ensureBooted(){this.booted||(this.booted=!0,this.worker=new Worker(new URL(""+new URL("dlsim.worker-cA66-z1u.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=t=>this.onWorkerMessage(t.data),this.send({type:"init",config:{...this.config}}))}pauseIfActive(){this.isRunning&&this.send({type:"pause"}),this.isSweeping&&this.send({type:"stopSweep"})}requestRender(){this.pendingRender||(this.pendingRender=!0,requestAnimationFrame(()=>this.renderAll()))}syncTopbar(){var t,e,s,n;(e=(t=this.callbacks).onStatus)==null||e.call(t,this.lastStatusCls,this.lastStatusText),(n=(s=this.callbacks).onPerf)==null||n.call(s,this.lastPerfText)}emitStatus(t,e){var s,n;this.lastStatusCls=t,this.lastStatusText=e,(n=(s=this.callbacks).onStatus)==null||n.call(s,t,e)}appendLog(t){const e=t.replace(/\x1b\[[0-9;]*m/g,"");this.logLines.push(e),this.logLines.length>60&&this.logLines.shift();const s=this.$('[data-ref="logBox"]');s.textContent=this.logLines.join(`
`),s.scrollTop=s.scrollHeight}updateLabels(){this.$('[data-ref="snrVal"]').textContent=`${this.config.snrDb.toFixed(1)} dB`,this.$('[data-ref="mcsVal"]').textContent=`${this.config.mcs} (${ft(this.config.mcs,this.config.mcsTable)})`,this.$('[data-ref="harqVal"]').textContent=`${this.config.maxRounds}`,this.$('[data-ref="batchVal"]').textContent=`${this.config.slotsPerTick}`}updateKpis(t){var r,a,i,p,c;const e=this.$('[data-ref="kpiCrc"]');e.textContent=t.lastCrcOk?"PASS":"FAIL",e.className=t.lastCrcOk?"pass":"fail",this.$('[data-ref="kpiHarq"]').textContent=`HARQ R${t.lastHarqRound}/${this.config.maxRounds} · LDPC ${t.lastLdpcIters} it`,this.$('[data-ref="kpiBler"]').textContent=`${(t.bler*100).toFixed(2)}%`,this.$('[data-ref="kpiSlots"]').textContent=`${t.totalSlots} slots (${t.errorSlots} R0 err)`,this.$('[data-ref="kpiBer"]').textContent=t.rawBer<1e-4&&t.rawBer>0?t.rawBer.toExponential(1):`${(t.rawBer*100).toFixed(2)}%`,this.$('[data-ref="kpiBitErr"]').textContent=`${t.lastSlotBitErrors} / ${t.lastSlotTotalBits} bits`;const s=this.$('[data-ref="kpiTp"]');s.textContent=`${t.effThroughputPct.toFixed(1)}%`,s.className=t.effThroughputPct>=90?"pass":t.effThroughputPct>=40?"amber":"fail",this.$('[data-ref="kpiMbps"]').textContent=`${t.effRateMbps.toFixed(2)} Mbps`;const n=t.qm===2?"QPSK":t.qm===4?"16-QAM":t.qm===6?"64-QAM":"256-QAM";this.$('[data-ref="kpiMod"]').textContent=n,this.$('[data-ref="kpiMcs"]').textContent=`MCS ${t.mcs} (Qm=${t.qm})`,this.$('[data-ref="kpiTbs"]').textContent=`${t.tbsBits}`,this.$('[data-ref="kpiRb"]').textContent=`${t.nRb} PRB · ${15*(1<<t.mu)} kHz`,this.$('[data-ref="kpiEvm"]').textContent=`${t.evmPct.toFixed(1)}%`,this.$('[data-ref="kpiMs"]').textContent=`${t.avgStepMs.toFixed(2)} ms`,this.$('[data-ref="kpiFft"]').textContent=`${t.ofdmSymbolSize}-FFT`,this.lastPerfText=`${t.avgStepMs.toFixed(1)} ms/slot`,(a=(r=this.callbacks).onPerf)==null||a.call(r,this.lastPerfText);const o=((i=lt.find(l=>l.id===this.config.channelModel))==null?void 0:i.label)??"AWGN";(c=(p=this.callbacks).onDiagramUpdate)==null||c.call(p,{dir:this.dir,channelLabel:o,snrDb:t.snrDb,mcs:t.mcs,modLabel:n,blerPct:t.bler*100,running:this.isRunning||this.isSweeping})}renderAll(){if(this.pendingRender=!1,!this.latestFrame)return;const t=this.latestFrame;this.updateKpis(t),this.constScope.render(t),this.specScope.render(t),this.chScope.render(t),this.$('[data-ref="advDrawer"]').open&&(this.iqScope.render(t),this.llrScope.render(t));const s=this.sweepRange??gt(this.config.mcs,this.config.channelModel);this.blerScope.render(this.blerPoints,t.snrDb,t.bler,s)}onWorkerMessage(t){var a;const e=this.$('[data-ref="btnPlay"]'),s=this.$('[data-ref="btnStep"]'),n=this.$('[data-ref="btnReset"]'),o=this.$('[data-ref="btnSweep"]'),r=this.$('[data-ref="metaBler"]');switch(t.type){case"status":{const i=t.state==="loading";e.disabled=i,s.disabled=i||this.isSweeping,n.disabled=i,o.disabled=i,t.state==="loading"?this.emitStatus("warn",t.message??"Loading WASM..."):t.state==="ready"||t.state==="paused"?(this.isRunning=!1,this.isSweeping=!1,e.textContent="▶ Run",o.textContent="📉 BLER Sweep",this.emitStatus("ok",`Ready (${this.dir.toUpperCase()} Paused)`)):t.state==="running"?(this.isRunning=!0,this.isSweeping=!1,e.textContent="⏸ Pause",o.textContent="📉 BLER Sweep",this.emitStatus("run",`Running ${this.dir.toUpperCase()} Live`)):t.state==="sweeping"?(this.isSweeping=!0,o.textContent="⏹ Stop Sweep",this.emitStatus("warn",t.message??"Sweeping SNR...")):t.state==="error"&&(this.emitStatus("err",`Error: ${t.message}`),this.appendLog(`[ERROR] ${t.message}`));break}case"telemetry":this.latestFrame=t.frame,this.requestRender();break;case"sweepPoint":this.blerPoints.push(t.point),r.textContent=`Sweep ${(t.progress*100).toFixed(0)}% (${t.point.snrDb.toFixed(1)} dB · ${t.point.slots} sl)`,this.requestRender();break;case"sweepDone":{this.isSweeping=!1,o.textContent="📉 BLER Sweep";const i=((a=lt.find(p=>p.id===this.config.channelModel))==null?void 0:a.label.split(" ")[1])??"AWGN";r.textContent=`MCS ${this.config.mcs} (${ft(this.config.mcs,this.config.mcsTable)}) · ${i} · ${this.blerPoints.length} pts`,this.requestRender();break}case"log":this.appendLog(t.line);break}}bindControls(){const t=this.$('[data-ref="snrSlider"]'),e=this.$('[data-ref="mcsSlider"]'),s=this.$('[data-ref="bwSelect"]'),n=this.$('[data-ref="chSelect"]'),o=this.$('[data-ref="harqSlider"]'),r=this.$('[data-ref="batchSlider"]');t.addEventListener("input",()=>{this.config.snrDb=parseFloat(t.value),this.updateLabels(),this.send({type:"updateLive",snrDb:this.config.snrDb,mcs:this.config.mcs,slotsPerTick:this.config.slotsPerTick,maxRounds:this.config.maxRounds})}),e.addEventListener("input",()=>{this.config.mcs=parseInt(e.value,10),this.updateLabels(),this.isSweeping&&this.send({type:"stopSweep"}),this.blerPoints=[],this.sweepRange=null,this.specScope.resetPeak(),this.send({type:"updateLive",snrDb:this.config.snrDb,mcs:this.config.mcs,slotsPerTick:this.config.slotsPerTick,maxRounds:this.config.maxRounds})}),o.addEventListener("input",()=>{this.config.maxRounds=parseInt(o.value,10),this.updateLabels(),this.send({type:"updateLive",snrDb:this.config.snrDb,mcs:this.config.mcs,slotsPerTick:this.config.slotsPerTick,maxRounds:this.config.maxRounds})}),r.addEventListener("input",()=>{this.config.slotsPerTick=parseInt(r.value,10),this.updateLabels(),this.send({type:"updateLive",snrDb:this.config.snrDb,mcs:this.config.mcs,slotsPerTick:this.config.slotsPerTick,maxRounds:this.config.maxRounds})}),s.addEventListener("change",()=>{const a=nt.find(i=>i.id===s.value)??nt[0];this.config.nRb=a.nRb,this.config.mu=a.mu,this.blerPoints=[],this.sweepRange=null,this.specScope.resetPeak(),this.send({type:"init",config:{...this.config}})}),n.addEventListener("change",()=>{this.config.channelModel=parseInt(n.value,10),this.blerPoints=[],this.sweepRange=null,this.specScope.resetPeak(),this.send({type:"init",config:{...this.config}})}),this.$('[data-ref="btnPlay"]').addEventListener("click",()=>{this.isRunning?this.send({type:"pause"}):this.send({type:"start"})}),this.$('[data-ref="btnStep"]').addEventListener("click",()=>this.send({type:"stepOnce"})),this.$('[data-ref="btnReset"]').addEventListener("click",()=>{this.specScope.resetPeak(),this.send({type:"resetStats"})}),this.$('[data-ref="btnSweep"]').addEventListener("click",()=>{if(this.isSweeping){this.send({type:"stopSweep"});return}this.blerPoints=[];const a=gt(this.config.mcs,this.config.channelModel),i=Qt(this.config.channelModel);this.sweepRange=a,this.send({type:"startSweep",snrStart:a.start,snrEnd:a.end,snrStep:1,slotsPerPoint:i})})}}const Pt=24*1024*1024,yt=1329678674,G={AWGN:0,TDLA:1,TDLC:3},T={MAGIC:0,GNB_READY:1,UE_CONNECTED:2,GNB_ACK:3,STOP_FLAG:6,NOISE_AMP_X100:9,CFG_READY:12,GNB_TX_BLOCKS:16,GNB_TX_PWR_X10:20,DL_TAP_SEQ:28,UL_TAP_SEQ:29,DL_TAP_LEN:30,UL_TAP_LEN:31,UE1_CONNECTED:40,UE1_GNB_ACK:41,ACTIVE_UES:48,UE0_CHAN_MODEL:50,UE0_NOISE_X100:51,UE0_PLOSS_X10:52,UE1_CHAN_MODEL:53,UE1_NOISE_X100:54,UE1_PLOSS_X10:55,GNB_UL_NOISE_X100:60,GNB_DL_CONST_SEQ:72,GNB_DL_CONST_LEN:73,GNB_UL_CONST_SEQ:74,GNB_UL_CONST_LEN:75,DL_WRITE_POS:64,DL_READ_POS:65,UL_WRITE_POS:80,UL_READ_POS:81,UE1_DL_WRITE_POS:96,UE1_DL_READ_POS:97,UE1_UL_WRITE_POS:112,UE1_UL_READ_POS:113},$={DL_TAP:69632,UL_TAP:86016,GNB_DL_CONST_TAP:151552,GNB_UL_CONST_TAP:159744},Q=4096,z=2048;function zt(d,t){const e=d.length;for(let s=1,n=0;s<e;s++){let o=e>>1;for(;n&o;o>>=1)n^=o;if(n^=o,s<n){let r=d[s];d[s]=d[n],d[n]=r,r=t[s],t[s]=t[n],t[n]=r}}for(let s=2;s<=e;s<<=1){const n=-2*Math.PI/s,o=Math.cos(n),r=Math.sin(n),a=s>>1;for(let i=0;i<e;i+=s){let p=1,c=0;for(let l=0;l<a;l++){const u=d[i+l],b=t[i+l],x=d[i+l+a]*p-t[i+l+a]*c,L=d[i+l+a]*c+t[i+l+a]*p;d[i+l]=u+x,t[i+l]=b+L,d[i+l+a]=u-x,t[i+l+a]=b-L;const C=p*o-c*r;c=p*r+c*o,p=C}}}}const M=512,ct=new Float64Array(M);for(let d=0;d<M;d++)ct[d]=.5*(1-Math.cos(2*Math.PI*d/(M-1)));function j(d,t){const e=new Float32Array(M);if(t<M)return e;const s=new Float64Array(M),n=new Float64Array(M),o=new Float64Array(M),r=M>>1;let a=0;for(let c=0;c+M<=t;c+=r){for(let l=0;l<M;l++){const u=(c+l)*2;s[l]=d[u]*ct[l],n[l]=d[u+1]*ct[l]}zt(s,n);for(let l=0;l<M;l++)o[l]+=s[l]*s[l]+n[l]*n[l];a++}const i=Math.max(1,a)*M,p=M>>1;for(let c=0;c<M;c++){const l=c+p&M-1;e[c]=10*Math.log10(o[l]/i+1)}return e}function ht(d){const t=Math.min(window.devicePixelRatio||1,2),e=d.getBoundingClientRect(),s=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height)),o=Math.round(s*t),r=Math.round(n*t);return(d.width!==o||d.height!==r)&&(d.width=o,d.height=r),{w:s,h:n,dpr:t}}function q(d,t,e,s,n,o,r=!1){const{w:a,h:i,dpr:p}=ht(d),c=d.getContext("2d");if(!c)return;c.setTransform(p,0,0,p,0,0),c.clearRect(0,0,a,i);const l=r?36:40,u=r?10:12,b=r?16:18,x=r?20:24,L=a-l-u,C=i-b-x;if(L<=10||C<=10)return;c.strokeStyle="rgba(23, 27, 30, 0.10)",c.lineWidth=1,c.beginPath();for(let U=0;U<=8;U++){const m=Math.round(l+L*U/8)+.5;c.moveTo(m,b),c.lineTo(m,b+C)}for(let U=0;U<=4;U++){const m=Math.round(b+C*U/4)+.5;c.moveTo(l,m),c.lineTo(l+L,m)}c.stroke();const v=t.length,g=0,f=65,P=U=>b+C*(1-Math.max(0,Math.min(1,(U-g)/(f-g)))),S=288/512;c.fillStyle="rgba(30, 75, 82, 0.06)",c.fillRect(l+L*(.5-S*.5),b,L*S,C);const D=Math.round(l+L*.5)+.5;c.strokeStyle="rgba(23, 27, 30, 0.24)",c.setLineDash([3,3]),c.beginPath(),c.moveTo(D,b),c.lineTo(D,b+C),c.stroke(),c.setLineDash([]),c.strokeStyle="rgba(155, 82, 44, 0.55)",c.lineWidth=1,c.beginPath();for(let U=0;U<v;U++){const m=l+U/(v-1)*L,y=P(e[U]);U===0?c.moveTo(m,y):c.lineTo(m,y)}c.stroke(),c.beginPath();for(let U=0;U<v;U++){const m=l+U/(v-1)*L,y=P(t[U]);U===0?c.moveTo(m,y):c.lineTo(m,y)}c.lineTo(l+L,b+C),c.lineTo(l,b+C),c.closePath(),c.fillStyle=n,c.fill(),c.strokeStyle=s,c.lineWidth=1.4,c.beginPath();for(let U=0;U<v;U++){const m=l+U/(v-1)*L,y=P(t[U]);U===0?c.moveTo(m,y):c.lineTo(m,y)}if(c.stroke(),c.fillStyle="#6e777d",c.font="10px ui-monospace, monospace",r)c.fillText("65dB",3,b+4),c.fillText("32dB",3,b+C*.5+3),c.fillText("0dB",8,b+C);else for(let U=0;U<=4;U++){const m=f-(f-g)*U/4;c.fillText(`${m.toFixed(0)}dB`,4,b+C*U/4+3)}c.fillText("-7.68 MHz",l,i-6),c.fillText("0 MHz",l+L*.5-16,i-6),c.fillText("+7.68 MHz",l+L-54,i-6),c.fillStyle="#171b1e",c.fillText(o,l+4,r?11:12)}const Y=0,ot=65,W=[[0,255,253,248],[.22,235,230,218],[.42,184,208,210],[.62,77,140,147],[.76,30,75,82],[.88,155,82,44],[1,92,38,13]],rt=(()=>{const d=new Uint8Array(768);for(let t=0;t<256;t++){const e=t/255;let s=0;for(;s<W.length-2&&e>W[s+1][0];)s++;const[n,o,r,a]=W[s],[i,p,c,l]=W[s+1],u=i>n?(e-n)/(i-n):0;d[t*3]=Math.round(o+(p-o)*u),d[t*3+1]=Math.round(r+(c-r)*u),d[t*3+2]=Math.round(a+(l-a)*u)}return d})();class Z{constructor(t=512,e=180){h(this,"bins");h(this,"rows");h(this,"offCanvas");h(this,"offCtx");h(this,"rowImg");h(this,"rowsPushed",0);this.bins=t,this.rows=e,this.offCanvas=document.createElement("canvas"),this.offCanvas.width=t,this.offCanvas.height=e,this.offCtx=this.offCanvas.getContext("2d"),this.rowImg=this.offCtx.createImageData(t,1),this.reset()}reset(){this.rowsPushed=0,this.offCtx.fillStyle="#fffdf8",this.offCtx.fillRect(0,0,this.bins,this.rows)}push(t){const{bins:e,rows:s,offCanvas:n,offCtx:o,rowImg:r}=this;o.drawImage(n,0,0,e,s-1,0,1,e,s-1);const a=r.data,i=255/(ot-Y),p=Math.min(e,t.length);for(let c=0;c<p;c++){let l=Math.round((t[c]-Y)*i);l<0?l=0:l>255&&(l=255);const u=c*4,b=l*3;a[u]=rt[b],a[u+1]=rt[b+1],a[u+2]=rt[b+2],a[u+3]=255}o.putImageData(r,0,0),this.rowsPushed++}render(t,e){const{w:s,h:n,dpr:o}=ht(t),r=t.getContext("2d");if(!r)return;r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,s,n);const a=40,i=12,p=18,c=24,l=s-a-i,u=n-p-c;if(l<=10||u<=10)return;r.imageSmoothingEnabled=!0,r.drawImage(this.offCanvas,0,0,this.bins,this.rows,a,p,l,u),r.strokeStyle="rgba(23, 27, 30, 0.20)",r.lineWidth=1,r.strokeRect(a+.5,p+.5,l-1,u-1);const b=288/512,x=Math.round(a+l*(.5-b*.5))+.5,L=Math.round(a+l*(.5+b*.5))+.5,C=Math.round(a+l*.5)+.5;r.strokeStyle="rgba(23, 27, 30, 0.24)",r.setLineDash([3,4]),r.beginPath(),r.moveTo(C,p),r.lineTo(C,p+u),r.stroke(),r.strokeStyle="rgba(30, 75, 82, 0.32)",r.setLineDash([2,4]),r.beginPath(),r.moveTo(x,p),r.lineTo(x,p+u),r.moveTo(L,p),r.lineTo(L,p+u),r.stroke(),r.setLineDash([]);const v=30,g=5,f=r.createLinearGradient(0,p+u,0,p);for(const[P,S,D,U]of W)f.addColorStop(P,`rgb(${S},${D},${U})`);r.fillStyle=f,r.fillRect(v,p,g,u),r.strokeStyle="rgba(23, 27, 30, 0.22)",r.strokeRect(v+.5,p+.5,g-1,u-1),r.fillStyle="#6e777d",r.font="10px ui-monospace, monospace",r.fillText(`${ot}dB`,2,p+7),r.fillText(`${Math.round((ot+Y)/2)}dB`,2,p+u*.5+3),r.fillText(`${Y}dB`,8,p+u),r.fillText("-7.68 MHz",a,n-7),r.fillText("0 MHz",a+l*.5-16,n-7),r.fillText("+7.68 MHz",a+l-56,n-7),r.fillStyle="#171b1e",r.fillText(`${e} · newest ↑ (${Math.min(this.rowsPushed,this.rows)}/${this.rows})`,a+4,12)}}function J(d,t){const n=new Int16Array(2304);let o=0;const r=new Float64Array(512),a=new Float64Array(512);for(let i=0;i<4;i++){const p=i===0?44:44+i*548;if(p+512>t)break;for(let l=0;l<512;l++)r[l]=d[(p+l)*2],a[l]=d[(p+l)*2+1];for(let l=1,u=0;l<512;l++){let b=256;for(;u&b;b>>=1)u^=b;if(u^=b,l<u){let x=r[l];r[l]=r[u],r[u]=x,x=a[l],a[l]=a[u],a[u]=x}}for(let l=2;l<=512;l<<=1){const u=-2*Math.PI/l,b=Math.cos(u),x=Math.sin(u),L=l>>1;for(let C=0;C<512;C+=l){let v=1,g=0;for(let f=0;f<L;f++){const P=r[C+f],S=a[C+f],D=r[C+f+L]*v-a[C+f+L]*g,U=r[C+f+L]*g+a[C+f+L]*v;r[C+f]=P+D,a[C+f]=S+U,r[C+f+L]=P-D,a[C+f+L]=S-U;const m=v*b-g*x;g=v*x+g*b,v=m}}}const c=1/22.627;for(let l=1;l<=144;l++)n[o++]=Math.max(-32767,Math.min(32767,Math.round(r[l]*c))),n[o++]=Math.max(-32767,Math.min(32767,Math.round(a[l]*c)));for(let l=368;l<512;l++)n[o++]=Math.max(-32767,Math.min(32767,Math.round(r[l]*c))),n[o++]=Math.max(-32767,Math.min(32767,Math.round(a[l]*c)))}return n.subarray(0,o)}function I(d,t,e,s,n,o="#1e4b52"){const{w:r,h:a,dpr:i}=ht(d),p=d.getContext("2d");if(!p)return;p.setTransform(i,0,0,i,0,0),p.clearRect(0,0,r,a);const c=r*.5,l=a*.5+4,u=Math.min(r,a-24)*.44;if(u<=12)return;if(p.strokeStyle="rgba(23, 27, 30, 0.22)",p.lineWidth=1,p.beginPath(),p.moveTo(c-u,l),p.lineTo(c+u,l),p.moveTo(c,l-u),p.lineTo(c,l+u),p.stroke(),p.strokeStyle="rgba(23, 27, 30, 0.14)",p.setLineDash([4,4]),p.beginPath(),p.arc(c,l,u/2.1,0,Math.PI*2),p.stroke(),p.setLineDash([]),s===2||s===4||s===6||s===8){const L=s===2?2:s===4?4:s===6?8:16,C=s===2?Math.SQRT2:Math.sqrt(s===4?10:s===6?42:170),v=u/(2.1*C)*2,g=(L-1)*.5,f=L>=16?2:3.5;p.strokeStyle="rgba(155, 82, 44, 0.58)",p.lineWidth=1,p.beginPath();for(let P=0;P<L;P++)for(let S=0;S<L;S++){const D=c+(P-g)*v,U=l-(S-g)*v;p.moveTo(D-f,U),p.lineTo(D+f,U),p.moveTo(D,U-f),p.lineTo(D,U+f)}p.stroke()}const b=Math.min(e,t.length>>1);if(b>0){let L=0;for(let f=0;f<b;f++){const P=t[2*f],S=t[2*f+1];L+=P*P+S*S}const v=Math.max(8,Math.sqrt(L/b))*2.1;p.fillStyle=o,p.globalAlpha=.78;const g=s>0&&s<=4?2.8:b>800?1.8:2.2;for(let f=0;f<b;f++){const P=c+t[2*f]/v*u,S=l-t[2*f+1]/v*u;P>=4&&P<=r-4&&S>=16&&S<=a-4&&p.fillRect(P-g*.5,S-g*.5,g,g)}p.globalAlpha=1}p.fillStyle="#6e777d",p.font="10px ui-monospace, monospace",p.fillText("I",c+u-8,l-5),p.fillText("Q",c+5,l-u+10);const x=s===2?"QPSK":s===4?"16-QAM":s===6?"64-QAM":s===8?"256-QAM":"OFDM FFT";p.fillStyle="#171b1e",p.fillText(`${n} · ${x} · ${b} REs`,8,13)}class jt{constructor(t,e){h(this,"root");h(this,"onDiagramUpdate");h(this,"sab",null);h(this,"ctrl",null);h(this,"gnbWorker",null);h(this,"ueWorker",null);h(this,"pollTimer",null);h(this,"running",!1);h(this,"lastSsbText","");h(this,"lastBlkRate",0);h(this,"lastSlots",0);h(this,"lastPollTime",0);h(this,"lastDlTapSeq",-1);h(this,"lastUlTapSeq",-1);h(this,"lastDlConstSeq",-1);h(this,"lastUlConstSeq",-1);h(this,"dlConstIq",null);h(this,"dlConstQm",0);h(this,"ulConstIq",null);h(this,"ulConstQm",0);h(this,"dlPeak",new Float32Array(512));h(this,"ulPeak",new Float32Array(512));h(this,"dlWaterfall",new Z(512,180));h(this,"ulWaterfall",new Z(512,180));h(this,"dlBottomMode","waterfall");h(this,"ulBottomMode","waterfall");h(this,"lastDlIq",null);h(this,"lastDlIqLen",0);h(this,"lastUlIq",null);h(this,"lastUlIqLen",0);h(this,"lastDlSpec",null);h(this,"lastUlSpec",null);h(this,"gnbLogs",['[gNB] Ready — click "Start L2" to launch 5G NR gNB + UE (--phy-test)']);h(this,"ueLogs",["[nrUE] Ready — waits for gNB phy-test RRC blobs over SharedArrayBuffer"]);this.root=t,this.onDiagramUpdate=e,this.renderMarkup(),this.bindEvents()}renderMarkup(){this.root.innerHTML=`
      <!-- 1. Harmonized Compact Command Bar (same style as L1 & L3) -->
      <section class="sa-cmdbar card">
        <div class="sa-cmd-left">
          <button id="rfBtnStart" class="primary">▶ Start L2</button>
          <button id="rfBtnStop" disabled>⏹ Stop</button>
          <label class="cmd-inline-field">DL MCS <strong id="rfDlMcsVal">9</strong>
            <input id="rfDlMcs" type="range" min="0" max="27" step="1" value="9" />
          </label>
          <label class="cmd-inline-field">UL MCS <strong id="rfUlMcsVal">9</strong>
            <input id="rfUlMcs" type="range" min="0" max="27" step="1" value="9" />
          </label>
          <label class="cmd-inline-field">AWGN <strong id="rfNoiseVal">0 σ</strong>
            <input id="rfNoise" type="range" min="0" max="450" step="5" value="0" />
          </label>
        </div>
        <div class="sa-cmd-metrics">
          <div class="sa-mini-kpi"><span>Link</span><strong id="rfKpiLink">IDLE</strong></div>
          <div class="sa-mini-kpi"><span>DL HARQ</span><strong id="rfKpiUeDl" class="pass">—</strong></div>
          <div class="sa-mini-kpi"><span>UL HARQ</span><strong id="rfKpiUeUl" class="pass">—</strong></div>
          <div class="sa-mini-kpi"><span>RFSim</span><strong id="rfKpiSpeed" class="cyan">0 blk/s</strong></div>
        </div>
      </section>

      <!-- 2. Harmonized 2-Column 7.2x Fronthaul DL | UL Scopes -->
      <main class="scopes-grid rfsim-grid">
        <div class="scope-card">
          <div class="scope-header">
            <span class="scope-title">Downlink OFDM Spectrum (7.2x FH DL)</span>
            <span class="scope-meta">RU ↔ DU · 512-FFT</span>
          </div>
          <div class="canvas-wrap"><canvas id="rfDlSpec"></canvas></div>
        </div>
        <div class="scope-card">
          <div class="scope-header">
            <span class="scope-title">Uplink OFDM Spectrum (7.2x FH UL)</span>
            <span class="scope-meta">RU ↔ DU · 512-FFT</span>
          </div>
          <div class="canvas-wrap"><canvas id="rfUlSpec"></canvas></div>
        </div>
        <div class="scope-card">
          <div class="scope-header">
            <span class="scope-title" id="rfDlBottomTitle">Downlink Waterfall / Constellation</span>
            <div class="mini-toggle" data-rf-view="dl">
              <button type="button" class="mini-toggle-btn active" data-mode="waterfall">Waterfall</button>
              <button type="button" class="mini-toggle-btn" data-mode="constellation">Constellation</button>
            </div>
          </div>
          <div class="canvas-wrap"><canvas id="rfDlIq"></canvas></div>
        </div>
        <div class="scope-card">
          <div class="scope-header">
            <span class="scope-title" id="rfUlBottomTitle">Uplink Waterfall / Constellation</span>
            <div class="mini-toggle" data-rf-view="ul">
              <button type="button" class="mini-toggle-btn active" data-mode="waterfall">Waterfall</button>
              <button type="button" class="mini-toggle-btn" data-mode="constellation">Constellation</button>
            </div>
          </div>
          <div class="canvas-wrap"><canvas id="rfUlIq"></canvas></div>
        </div>
      </main>

      <!-- 3. Collapsible L2 Logs -->
      <details class="log-drawer">
        <summary>Logs (gNB / UE) <span id="rfKpiSsb" class="log-drawer-meta">SSB —</span></summary>
        <div class="split-logs">
          <div class="log-box" id="rfGnbLog"></div>
          <div class="log-box" id="rfUeLog"></div>
        </div>
      </details>
    `,this.flushLogs()}$(t){return this.root.querySelector(`#${t}`)}bindEvents(){const t=this.$("rfDlMcs"),e=this.$("rfUlMcs"),s=this.$("rfNoise");t.addEventListener("input",()=>{this.$("rfDlMcsVal").textContent=t.value}),e.addEventListener("input",()=>{this.$("rfUlMcsVal").textContent=e.value}),s.addEventListener("input",()=>{const n=parseInt(s.value,10);this.$("rfNoiseVal").textContent=`${n} σ`,this.ctrl&&Atomics.store(this.ctrl,T.NOISE_AMP_X100,n*100)}),this.$("rfBtnStart").addEventListener("click",()=>this.start()),this.$("rfBtnStop").addEventListener("click",()=>this.stop()),this.root.querySelectorAll(".mini-toggle[data-rf-view]").forEach(n=>{const o=n.dataset.rfView;n.querySelectorAll(".mini-toggle-btn").forEach(r=>{r.addEventListener("click",()=>{const a=r.dataset.mode;n.querySelectorAll(".mini-toggle-btn").forEach(i=>i.classList.toggle("active",i===r)),o==="dl"?this.dlBottomMode=a:this.ulBottomMode=a,this.renderBottomCanvas(o)})})})}renderBottomCanvas(t){if(t==="dl"){const e=this.$("rfDlIq");if(this.dlBottomMode==="waterfall")this.dlWaterfall.render(e,"7.2x FH DL · 24 PRB Waterfall");else if(this.dlConstIq&&this.dlConstIq.length>0)I(e,this.dlConstIq,this.dlConstIq.length>>1,this.dlConstQm,"7.2x FH DL · gNB TX PDSCH (Pre-Channel)","#1e4b52");else if(this.lastDlIq&&this.lastDlIqLen>=556){const s=J(this.lastDlIq,this.lastDlIqLen);I(e,s,s.length>>1,0,"7.2x FH DL (OFDM)","#1e4b52")}else I(e,new Int16Array(0),0,0,"7.2x FH DL","#1e4b52")}else{const e=this.$("rfUlIq");if(this.ulBottomMode==="waterfall")this.ulWaterfall.render(e,"7.2x FH UL · 24 PRB Waterfall");else if(this.ulConstIq&&this.ulConstIq.length>0)I(e,this.ulConstIq,this.ulConstIq.length>>1,this.ulConstQm,"7.2x FH UL · gNB RX PUSCH (Post-Channel)","#15803d");else if(this.lastUlIq&&this.lastUlIqLen>=556){const s=J(this.lastUlIq,this.lastUlIqLen);I(e,s,s.length>>1,0,"7.2x FH UL (OFDM)","#15803d")}else I(e,new Int16Array(0),0,0,"7.2x FH UL","#15803d")}}appendLog(t,e){const s=e.replace(/\x1b\[[0-9;]*m/g,""),n=t==="gnb"?this.gnbLogs:this.ueLogs;n.push(s),n.length>80&&n.shift(),this.parseStatsLine(t,s),this.flushLogs()}flushLogs(){const t=this.root.querySelector("#rfGnbLog"),e=this.root.querySelector("#rfUeLog");t&&(t.textContent=this.gnbLogs.join(`
`),t.scrollTop=t.scrollHeight),e&&(e.textContent=this.ueLogs.join(`
`),e.scrollTop=e.scrollHeight)}parseStatsLine(t,e){if(t==="ue"){const s=e.match(/SSB 0 SINR ([-\d.]+) dB RSRP ([-\d.]+) dBm/);s&&(this.lastSsbText=`SINR ${s[1]} dB · ${s[2]} dBm`,this.$("rfKpiSsb").textContent=`SSB ${s[1]} dB · ${s[2]} dBm`);const n=e.match(/DL harq:\s*([\d/]+)/);if(n){const a=n[1].split("/").slice(1).some(i=>parseInt(i,10)>0);this.$("rfKpiUeDl").textContent=n[1],this.$("rfKpiUeDl").className=a?"amber":"pass"}const o=e.match(/UL harq:\s*([\d/]+)/);if(o){const a=o[1].split("/").slice(1).some(i=>parseInt(i,10)>0);this.$("rfKpiUeUl").textContent=o[1],this.$("rfKpiUeUl").className=a?"amber":"pass"}}}requestRender(){this.lastDlSpec&&q(this.$("rfDlSpec"),this.lastDlSpec,this.dlPeak,"#1e4b52","rgba(30, 75, 82, 0.14)","7.2x FH DL · 24 PRB @ 15.36 Msps"),this.lastUlSpec&&q(this.$("rfUlSpec"),this.lastUlSpec,this.ulPeak,"#15803d","rgba(21, 128, 61, 0.14)","7.2x FH UL · 24 PRB @ 15.36 Msps"),this.renderBottomCanvas("dl"),this.renderBottomCanvas("ul")}start(){if(this.running)return;if(!window.crossOriginIsolated){this.appendLog("gnb","[ERROR] Cross-Origin Isolation (COOP/COEP) required for SharedArrayBuffer!");return}this.running=!0,this.dlPeak.fill(0),this.ulPeak.fill(0),this.dlWaterfall.reset(),this.ulWaterfall.reset(),this.lastDlIq=null,this.lastDlIqLen=0,this.lastUlIq=null,this.lastUlIqLen=0,this.lastDlConstSeq=-1,this.lastUlConstSeq=-1,this.dlConstIq=null,this.ulConstIq=null,this.renderBottomCanvas("dl"),this.renderBottomCanvas("ul"),this.lastDlTapSeq=-1,this.lastUlTapSeq=-1,this.lastSlots=0,this.lastPollTime=performance.now(),this.gnbLogs=["[gNB] Allocating 24 MB SharedArrayBuffer RFSimulator bus..."],this.ueLogs=["[nrUE] Spawning nrUE Web Worker..."],this.flushLogs(),this.sab=new SharedArrayBuffer(Pt),this.ctrl=new Int32Array(this.sab,0,128),Atomics.store(this.ctrl,T.MAGIC,yt);const t=parseInt(this.$("rfNoise").value,10);Atomics.store(this.ctrl,T.NOISE_AMP_X100,t*100);const e=parseInt(this.$("rfDlMcs").value,10),s=parseInt(this.$("rfUlMcs").value,10);this.$("rfBtnStart").disabled=!0,this.$("rfBtnStop").disabled=!1,this.$("rfDlMcs").disabled=!0,this.$("rfUlMcs").disabled=!0,this.$("rfKpiLink").textContent="BOOTING",this.$("rfKpiLink").className="amber",this.gnbWorker=new Worker(new URL(""+new URL("gnb.worker-Cdrw9qXg.js",import.meta.url).href,import.meta.url),{type:"module"}),this.ueWorker=new Worker(new URL(""+new URL("ue.worker-DmZ8fIUR.js",import.meta.url).href,import.meta.url),{type:"module"}),this.gnbWorker.onmessage=n=>{const o=n.data;o.type==="log"?this.appendLog("gnb",o.line):o.type==="error"?this.appendLog("gnb",`[ERROR] ${o.message}`):o.type==="exited"&&this.appendLog("gnb",`[gNB] Exited cleanly (rc=${o.rc})`)},this.ueWorker.onmessage=n=>{const o=n.data;o.type==="log"?this.appendLog("ue",o.line):o.type==="error"?this.appendLog("ue",`[ERROR] ${o.message}`):o.type==="exited"&&this.appendLog("ue",`[nrUE] Exited cleanly (rc=${o.rc})`)},this.gnbWorker.postMessage({type:"start",sab:this.sab,dlMcs:e,ulMcs:s}),this.ueWorker.postMessage({type:"start",sab:this.sab}),this.pollTimer=window.setInterval(()=>this.pollTelemetry(),50)}stop(){if(!this.running)return;if(this.running=!1,this.pollTimer!==null&&(window.clearInterval(this.pollTimer),this.pollTimer=null),this.ctrl){Atomics.store(this.ctrl,T.STOP_FLAG,1);for(const s of[T.STOP_FLAG,T.CFG_READY,T.GNB_READY,T.GNB_ACK,T.DL_WRITE_POS,T.DL_READ_POS,T.UL_WRITE_POS,T.UL_READ_POS])Atomics.notify(this.ctrl,s)}const t=this.gnbWorker,e=this.ueWorker;this.gnbWorker=null,this.ueWorker=null,window.setTimeout(()=>{t==null||t.terminate(),e==null||e.terminate()},1200),this.$("rfBtnStart").disabled=!1,this.$("rfBtnStop").disabled=!0,this.$("rfDlMcs").disabled=!1,this.$("rfUlMcs").disabled=!1,this.$("rfKpiLink").textContent="STOPPED",this.$("rfKpiLink").className="",this.lastBlkRate=0,this.lastSsbText="",this.emitDiagram(!1)}emitDiagram(t){var e;(e=this.onDiagramUpdate)==null||e.call(this,{running:this.running,linked:t,blkRate:this.lastBlkRate,dlMcs:parseInt(this.$("rfDlMcs").value,10),ulMcs:parseInt(this.$("rfUlMcs").value,10),noiseSigma:parseInt(this.$("rfNoise").value,10),ssbText:this.lastSsbText})}pollTelemetry(){if(!this.sab||!this.ctrl)return;const t=Atomics.load(this.ctrl,T.GNB_READY),e=Atomics.load(this.ctrl,T.UE_CONNECTED),s=Atomics.load(this.ctrl,T.GNB_ACK),n=Atomics.load(this.ctrl,T.GNB_TX_BLOCKS);s?(this.$("rfKpiLink").textContent="LINKED",this.$("rfKpiLink").className="pass"):t&&(this.$("rfKpiLink").textContent=e?"HANDSHAKE":"gNB READY",this.$("rfKpiLink").className="cyan");const o=performance.now(),r=(o-this.lastPollTime)/1e3;if(r>=.4){const l=Math.max(0,(n-this.lastSlots)/r);this.lastSlots=n,this.lastPollTime=o,this.lastBlkRate=Math.round(l),this.$("rfKpiSpeed").textContent=`${this.lastBlkRate} blk/s`,this.emitDiagram(s!==0)}const a=Atomics.load(this.ctrl,T.GNB_DL_CONST_SEQ);if(a!==this.lastDlConstSeq&&a>0){this.lastDlConstSeq=a;const l=Atomics.load(this.ctrl,T.GNB_DL_CONST_LEN),u=Math.min(z,l&65535);this.dlConstQm=l>>>16&255,u>0&&(this.dlConstIq=new Int16Array(u*2),this.dlConstIq.set(new Int16Array(this.sab,$.GNB_DL_CONST_TAP,u*2)),this.dlBottomMode==="constellation"&&this.renderBottomCanvas("dl"))}const i=Atomics.load(this.ctrl,T.GNB_UL_CONST_SEQ);if(i!==this.lastUlConstSeq&&i>0){this.lastUlConstSeq=i;const l=Atomics.load(this.ctrl,T.GNB_UL_CONST_LEN),u=Math.min(z,l&65535);this.ulConstQm=l>>>16&255,u>0&&(this.ulConstIq=new Int16Array(u*2),this.ulConstIq.set(new Int16Array(this.sab,$.GNB_UL_CONST_TAP,u*2)),this.ulBottomMode==="constellation"&&this.renderBottomCanvas("ul"))}const p=Atomics.load(this.ctrl,T.DL_TAP_SEQ);if(p!==this.lastDlTapSeq){this.lastDlTapSeq=p;const l=Math.min(Q,Atomics.load(this.ctrl,T.DL_TAP_LEN));if(l>=512){const u=new Int16Array(l*2);u.set(new Int16Array(this.sab,$.DL_TAP,l*2)),this.lastDlIq=u,this.lastDlIqLen=l;const b=j(u,l);for(let x=0;x<512;x++)this.dlPeak[x]=Math.max(this.dlPeak[x]-.25,b[x]);this.lastDlSpec=b,this.dlWaterfall.push(b),q(this.$("rfDlSpec"),b,this.dlPeak,"#1e4b52","rgba(30, 75, 82, 0.14)","7.2x FH DL · 24 PRB @ 15.36 Msps"),this.renderBottomCanvas("dl")}}const c=Atomics.load(this.ctrl,T.UL_TAP_SEQ);if(c!==this.lastUlTapSeq){this.lastUlTapSeq=c;const l=Math.min(Q,Atomics.load(this.ctrl,T.UL_TAP_LEN));if(l>=512){const u=new Int16Array(l*2);u.set(new Int16Array(this.sab,$.UL_TAP,l*2)),this.lastUlIq=u,this.lastUlIqLen=l;const b=j(u,l);for(let x=0;x<512;x++)this.ulPeak[x]=Math.max(this.ulPeak[x]-.25,b[x]);this.lastUlSpec=b,this.ulWaterfall.push(b),q(this.$("rfUlSpec"),b,this.ulPeak,"#15803d","rgba(21, 128, 61, 0.14)","7.2x FH UL · 24 PRB @ 15.36 Msps"),this.renderBottomCanvas("ul")}}}}const Zt=1329678659,Jt=4*1024*1024,Dt=2048,kt=2040,R={MAGIC:0,CORE_READY:1,STOP_FLAG:2,UE_TUN_UP:4,UE_IPV4_BE:5,N2_UL_COUNT:7,N2_DL_COUNT:8,N3_UL_PKTS:9,N3_UL_BYTES:10,N3_DL_PKTS:11,N3_DL_BYTES:12,TUN_TX_PKTS:13,TUN_RX_PKTS:14,UE1_TUN_UP:48,UE1_IPV4_BE:49,TUN1_TX_PKTS:50,TUN1_RX_PKTS:51},X={TUN_TX:4,TUN_RX:5,TUN1_TX:6,TUN1_RX:7},pt=[{headIdx:16,tailIdx:17,baseOff:4096,slots:64},{headIdx:20,tailIdx:21,baseOff:135168,slots:64},{headIdx:24,tailIdx:25,baseOff:266240,slots:256},{headIdx:28,tailIdx:29,baseOff:790528,slots:256},{headIdx:32,tailIdx:33,baseOff:1314816,slots:256},{headIdx:36,tailIdx:37,baseOff:1839104,slots:256},{headIdx:40,tailIdx:41,baseOff:2363392,slots:256},{headIdx:44,tailIdx:45,baseOff:2887680,slots:256}];function te(d,t){const e=pt[t];if(!e)return 0;const s=new Int32Array(d,0,128);return Math.max(0,Atomics.load(s,e.headIdx)-Atomics.load(s,e.tailIdx))}function ee(d,t,e,s=0){const n=pt[t];if(!n||e.length===0||e.length>kt)return!1;const o=new Int32Array(d,0,128);if(Atomics.load(o,R.STOP_FLAG)!==0)return!1;const r=Atomics.load(o,n.headIdx),a=Atomics.load(o,n.tailIdx);if(r-a>=n.slots)return!1;const i=n.baseOff+(r&n.slots-1)*Dt,p=new Uint32Array(d,i,2);return p[0]=e.length>>>0,p[1]=s>>>0,new Uint8Array(d,i+8,e.length).set(e),Atomics.store(o,n.headIdx,r+1),Atomics.notify(o,n.headIdx),!0}function mt(d,t){const e=pt[t];if(!e)return null;const s=new Int32Array(d,0,128),n=Atomics.load(s,e.headIdx),o=Atomics.load(s,e.tailIdx);if(n===o)return null;const r=e.baseOff+(o&e.slots-1)*Dt,a=new Uint32Array(d,r,2),i=Math.min(a[0],kt),p=a[1]>>>0,c=new Uint8Array(i);return c.set(new Uint8Array(d,r+8,i)),Atomics.store(s,e.tailIdx,o+1),Atomics.notify(s,e.tailIdx),{data:c,meta:p}}function se(d){const t=new Int32Array(d,0,128);Atomics.store(t,R.STOP_FLAG,1);const e=[R.STOP_FLAG,R.CORE_READY,16,17,20,21,24,25,28,29,32,33,36,37,40,41,44,45];for(const s of e)Atomics.notify(t,s)}function St(d){return`${d>>>24&255}.${d>>>16&255}.${d>>>8&255}.${d&255}`}const ae=[10,60,0,1];function ie(d,t,e){let s=0;for(let n=0;n<e;n+=2){const o=d[t+n],r=n+1<e?d[t+n+1]:0;s+=o<<8|r}for(;s>65535;)s=(s&65535)+(s>>>16);return~s&65535}function ne(d,t,e,s,n){const o=8+n.length,r=20+o,a=new Uint8Array(r);a[0]=69,a[2]=r>>>8&255,a[3]=r&255,a[6]=64,a[8]=64,a[9]=17,a.set(d,12),a.set(t,16);const i=ie(a,0,20);return a[10]=i>>>8&255,a[11]=i&255,a[20]=e>>>8&255,a[21]=e&255,a[22]=s>>>8&255,a[23]=s&255,a[24]=o>>>8&255,a[25]=o&255,a[26]=0,a[27]=0,a.set(n,28),a}function le(d){if(d.length<20||d[0]>>>4!==4)return null;const t=(d[0]&15)*4;if(d.length<t)return null;const e=Math.min(d.length,d[2]<<8|d[3]),s=d[9],n=[d[12],d[13],d[14],d[15]],o=[d[16],d[17],d[18],d[19]];return s===1&&e>=t+8?{protocol:s,srcIp:n,dstIp:o,icmpType:d[t],icmpId:d[t+4]<<8|d[t+5],icmpSeq:d[t+6]<<8|d[t+7],payload:d.slice(t+8,e)}:s===17&&e>=t+8?{protocol:s,srcIp:n,dstIp:o,srcPort:d[t]<<8|d[t+1],dstPort:d[t+2]<<8|d[t+3],payload:d.slice(t+8,e)}:{protocol:s,srcIp:n,dstIp:o,payload:d.slice(t,e)}}const oe=[10,60,0,2],re=[10,60,0,3],xt=["AWGN / Clean","TDL-A (100ns)","TDL-B (150ns)","TDL-C (250ns)","TDL-D (LOS)"],Lt=["AWGN","TDL-A","TDL-B","TDL-C","TDL-D LOS"],Ut={ue1:{tab:"ue",title:"UE1 · nrUE #1 (10.60.0.2)",subtitle:"IMSI 2089900007487 · Virtual TUN0 · 5G NR UE"},ue2:{tab:"ue",title:"UE2 · nrUE #2 (10.60.0.3)",subtitle:"IMSI 2089900007488 · Virtual TUN1 · 5G NR UE"},"air-ue1":{tab:"air",title:"UE1 Radio Channel (Uu₁)",subtitle:"Shared gNB DL broadcast + independent UE1 3GPP TDL / Path Loss / Noise"},"air-ue2":{tab:"air",title:"UE2 Radio Channel (Uu₂)",subtitle:"Shared gNB DL broadcast + independent UE2 3GPP TDL / Path Loss / Noise"},"gnb-ru":{tab:"gnb",title:"RU · Radio Unit (RFSim SAB)",subtitle:"Band 78 TDD · 24 PRB · 15.36 Msps · DL Broadcast & UL Superposition"},"gnb-du":{tab:"gnb",title:"DU · Distributed Unit (PHY / NR MAC / RLC)",subtitle:"OFDM + DMRS + LDPC + PF Scheduler + HARQ + RLC UM/AM"},"gnb-cucp":{tab:"gnb",title:"gNB-CU-CP (RRC / NGAP)",subtitle:"Control Plane · F1-C ↔ DU · E1 ↔ CU-UP · N2 SCTP ↔ AMF"},"gnb-cuup":{tab:"gnb",title:"gNB-CU-UP (SDAP / PDCP)",subtitle:"User Plane · F1-U ↔ DU · E1 ↔ CU-CP · N3 GTP-U ↔ UPF"},"core-amf":{tab:"core",title:"5GC AMF + AUSF / UDM",subtitle:"PLMN 208-99 · NGAP N2 · 3GPP 5G-AKA Milenage · 128-NIA2 NAS Security"},"core-smf":{tab:"core",title:"5GC SMF (Session Management)",subtitle:"DNN internet · QFI 9 · Static IPv4 Allocation (10.60.0.2 / 10.60.0.3)"},"core-upf":{tab:"core",title:"5GC UPF (GTP-U & Hairpin Router)",subtitle:"TS 29.281 GTP-U + QFI · Routes UE1 ↔ UE2 Hairpin & UE ↔ Virtual DN"},"core-dn":{tab:"core",title:"Virtual Data Network (10.60.0.1)",subtitle:"N6 IPv4 Endpoint · Responds to ICMP Echo (Ping) & UDP :5001 Echo"}};function B(d){return d.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}class de{constructor(t,e){h(this,"root");h(this,"diagram");h(this,"rfsimSab",null);h(this,"rfCtrl",null);h(this,"coreSab",null);h(this,"coreCtrl",null);h(this,"coreWorker",null);h(this,"gnbWorker",null);h(this,"ue1Worker",null);h(this,"ue2Worker",null);h(this,"pollTimer",null);h(this,"ulStreamTimers",[null,null]);h(this,"dlStreamOn",[!1,!1]);h(this,"running",!1);h(this,"runId",0);h(this,"dualUeMode",!0);h(this,"ue2Spawned",!1);h(this,"startPerfMs",0);h(this,"ue1TunUp",!1);h(this,"ue2TunUp",!1);h(this,"ue1PduReady",!1);h(this,"ue2PduReady",!1);h(this,"selectedNode","ue1");h(this,"ueLogView","ue1");h(this,"gnbLogFilter","all");h(this,"dlSubMode","waterfall");h(this,"ulSubMode","waterfall");h(this,"coreSnap",null);h(this,"ue1SinrText","");h(this,"ue2SinrText","");h(this,"ue1SinrDb",null);h(this,"ue2SinrDb",null);h(this,"ue1HarqText","—");h(this,"ue2HarqText","—");h(this,"lastBlkRate",0);h(this,"lastN3UlBytes",0);h(this,"lastN3DlBytes",0);h(this,"lastRateTime",0);h(this,"dlRxPkts",[0,0]);h(this,"ulTxSeq",[0,0]);h(this,"lastSlots",0);h(this,"lastPollTime",0);h(this,"lastDlTapSeq",-1);h(this,"lastUlTapSeq",-1);h(this,"lastDlConstSeq",-1);h(this,"lastUlConstSeq",-1);h(this,"dlConstIq",null);h(this,"dlConstQm",0);h(this,"ulConstIq",null);h(this,"ulConstQm",0);h(this,"dlPeak",new Float32Array(512));h(this,"ulPeak",new Float32Array(512));h(this,"dlWaterfall",new Z(512,120));h(this,"ulWaterfall",new Z(512,120));h(this,"lastDlSpec",null);h(this,"lastDlIq",null);h(this,"lastDlIqLen",0);h(this,"lastDlLabel","7.2x FH DL (gNB TX)");h(this,"lastUlSpec",null);h(this,"lastUlIq",null);h(this,"lastUlIqLen",0);h(this,"lastUlLabel","7.2x FH UL (gNB RX)");h(this,"callFlow",[]);h(this,"dataLog",['[UE-APP] Ready — click "Start 5G SA" above, then click any RAN or 5GC block in the diagram to inspect or configure it live.']);h(this,"gnbLogs",["[gNB SA] Ready — Multi-UE O-RU / gNB-DU / CU-CP / CU-UP over SharedArrayBuffer"]);h(this,"ue1Logs",["[UE1 · 10.60.0.2] Ready — IMSI 2089900007487 (5G-AKA Milenage + TUN0)"]);h(this,"ue2Logs",["[UE2 · 10.60.0.3] Ready — IMSI 2089900007488 (connects automatically after UE1)"]);this.root=t,this.diagram=e,this.renderMarkup(),this.bindEvents(),this.selectNode("ue1")}$(t){return this.root.querySelector(`#${t}`)}renderMarkup(){this.root.innerHTML=`
      <!-- 1. Compact Command Bar -->
      <section class="sa-cmdbar card">
        <div class="sa-cmd-left">
          <button id="saBtnStart" class="primary">▶ Start 5G SA</button>
          <button id="saBtnStop" disabled>⏹ Stop</button>
          <select id="saTopology" class="sa-topo-sel" aria-label="5G SA Topology">
            <option value="dual" selected>Dual-UE (UE1 + UE2)</option>
            <option value="single">Single-UE (UE1)</option>
          </select>
        </div>
        <div class="sa-cmd-metrics">
          <div class="sa-mini-kpi"><span>DL Load</span><strong id="saKpiDlRate" class="pass">0 kbps</strong></div>
          <div class="sa-mini-kpi"><span>UL Load</span><strong id="saKpiUlRate" class="cyan">0 kbps</strong></div>
          <div class="sa-mini-kpi"><span>UEs</span><strong id="saKpiUes">0 / 2</strong></div>
          <div class="sa-mini-kpi"><span>RFSim</span><strong id="saKpiSpeed" class="cyan">0 blk/s</strong></div>
        </div>
      </section>

      <!-- 2. Harmonized 2-Column 7.2x Fronthaul DL | UL Scopes (exact same grid as L2) -->
      <main class="scopes-grid rfsim-grid">
        <div class="scope-card">
          <div class="scope-header">
            <span class="scope-title">Downlink OFDM Spectrum (7.2x FH DL)</span>
            <span class="scope-meta">RU ↔ DU · 512-FFT</span>
          </div>
          <div class="canvas-wrap"><canvas id="saDlSpecCanvas"></canvas></div>
        </div>
        <div class="scope-card">
          <div class="scope-header">
            <span class="scope-title">Uplink OFDM Spectrum (7.2x FH UL)</span>
            <span class="scope-meta">RU ↔ DU · 512-FFT</span>
          </div>
          <div class="canvas-wrap"><canvas id="saUlSpecCanvas"></canvas></div>
        </div>
        <div class="scope-card">
          <div class="scope-header">
            <span class="scope-title">Downlink Waterfall / Constellation</span>
            <div class="mini-toggle" role="group" aria-label="DL sub-scope mode">
              <button class="mini-toggle-btn active" data-dl-sub="waterfall">Waterfall</button>
              <button class="mini-toggle-btn" data-dl-sub="constellation">Constellation</button>
            </div>
          </div>
          <div class="canvas-wrap"><canvas id="saDlSubCanvas"></canvas></div>
        </div>
        <div class="scope-card">
          <div class="scope-header">
            <span class="scope-title">Uplink Waterfall / Constellation</span>
            <div class="mini-toggle" role="group" aria-label="UL sub-scope mode">
              <button class="mini-toggle-btn active" data-ul-sub="waterfall">Waterfall</button>
              <button class="mini-toggle-btn" data-ul-sub="constellation">Constellation</button>
            </div>
          </div>
          <div class="canvas-wrap"><canvas id="saUlSubCanvas"></canvas></div>
        </div>
      </main>

      <!-- 3. Full-Width Contextual Component Inspector -->
      <section class="sa-inspector-full">
        <div class="scope-card sa-inspector-card">
          <div class="sa-insp-header">
            <div>
              <div class="scope-title" id="saInspTitle">UE1 · nrUE #1 (10.60.0.2)</div>
              <div class="scope-meta" id="saInspSub">IMSI 2089900007487 · Virtual TUN0</div>
            </div>
            <div class="mini-toggle" role="tablist">
              <button class="mini-toggle-btn active" data-insp-tab="ue">UE Data</button>
              <button class="mini-toggle-btn" data-insp-tab="air">RF Channels</button>
              <button class="mini-toggle-btn" data-insp-tab="gnb">gNB RAN</button>
              <button class="mini-toggle-btn" data-insp-tab="core">5G Core</button>
            </div>
          </div>

          <!-- Pane A: Simplified Per-UE UDP Streams (UL & DL) -->
          <div id="saPaneUe" class="sa-pane">
            <div class="sa-ue-strip">
              <div class="sa-ue-chip sa-ue-chip-1" id="saChipUe1">
                <div class="sa-ue-chip-head">
                  <div>
                    <strong>UE1 · 10.60.0.2</strong>
                    <span id="saChipUe1Info">DETACHED · SINR —</span>
                  </div>
                  <div class="sa-ue-stream-btns">
                    <button id="saBtnUe1Ul" class="preset" disabled>▶ UL Stream</button>
                    <button id="saBtnUe1Dl" class="preset" disabled>▶ DL Stream</button>
                  </div>
                </div>
              </div>
              <div class="sa-ue-chip sa-ue-chip-2" id="saChipUe2">
                <div class="sa-ue-chip-head">
                  <div>
                    <strong>UE2 · 10.60.0.3</strong>
                    <span id="saChipUe2Info">DETACHED · SINR —</span>
                  </div>
                  <div class="sa-ue-stream-btns">
                    <button id="saBtnUe2Ul" class="preset" disabled>▶ UL Stream</button>
                    <button id="saBtnUe2Dl" class="preset" disabled>▶ DL Stream</button>
                  </div>
                </div>
              </div>
            </div>
            <div class="scope-header" style="margin-top:2px">
              <span class="scope-meta" id="saDataStatus">Waiting for PDU Sessions...</span>
              <span class="scope-meta" id="saStreamStats">1200 B/pkt UDP · Independent UL &amp; DL</span>
            </div>
            <div class="log-box sa-console" id="saDataLog"></div>

            <details class="log-drawer">
              <summary>nrUE Modem Log</summary>
              <div style="padding:8px 10px;display:flex;flex-direction:column;gap:6px">
                <div class="mini-toggle" style="align-self:flex-start">
                  <button id="saBtnLogUe1" class="mini-toggle-btn active">UE1 Log</button>
                  <button id="saBtnLogUe2" class="mini-toggle-btn">UE2 Log</button>
                </div>
                <div class="log-box sa-sublog" id="saUeLogActive"></div>
              </div>
            </details>
          </div>

          <!-- Pane B: Shared Air & Per-UE 3GPP TDL Channel Controls -->
          <div id="saPaneAir" class="sa-pane" style="display:none">
            <div class="sa-presets" style="margin-bottom:2px">
              <button id="saPresetClean" class="preset">Clean Both</button>
              <button id="saPresetNearFar" class="preset">UE2 Cell-Edge (TDL-C + 8 dB)</button>
              <button id="saPresetBothTdl" class="preset">TDL-A + TDL-C</button>
            </div>
            <div class="sa-chan-stack">
              <div class="sa-chan-box sa-chan-ue1" id="saCardAirUe1">
                <div class="sa-chan-head">
                  <span>UE1 Radio Channel (Uu₁ · 10.60.0.2)</span>
                  <span class="scope-meta" id="saUe1ChanTag">AWGN · 0.0 dB</span>
                </div>
                <div class="sa-chan-controls">
                  <div class="field">
                    <label>3GPP Channel Model</label>
                    <select id="saUe1Model">
                      <option value="0" selected>AWGN / Clean</option>
                      <option value="1">TDL-A (NLOS 100ns)</option>
                      <option value="2">TDL-B (NLOS 150ns)</option>
                      <option value="3">TDL-C (NLOS 250ns)</option>
                      <option value="4">TDL-D (LOS 100ns)</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Path Loss <strong id="saUe1PlossVal">0.0 dB</strong></label>
                    <input id="saUe1Ploss" type="range" min="0" max="240" step="5" value="0" />
                  </div>
                  <div class="field">
                    <label>DL RX Noise <strong id="saUe1NoiseVal">0 σ</strong></label>
                    <input id="saUe1Noise" type="range" min="0" max="250" step="5" value="0" />
                  </div>
                </div>
              </div>

              <div class="sa-chan-box sa-chan-ue2" id="saCardAirUe2">
                <div class="sa-chan-head">
                  <span>UE2 Radio Channel (Uu₂ · 10.60.0.3)</span>
                  <span class="scope-meta" id="saUe2ChanTag">AWGN · 0.0 dB</span>
                </div>
                <div class="sa-chan-controls">
                  <div class="field">
                    <label>3GPP Channel Model</label>
                    <select id="saUe2Model">
                      <option value="0" selected>AWGN / Clean</option>
                      <option value="1">TDL-A (NLOS 100ns)</option>
                      <option value="2">TDL-B (NLOS 150ns)</option>
                      <option value="3">TDL-C (NLOS 250ns)</option>
                      <option value="4">TDL-D (LOS 100ns)</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Path Loss <strong id="saUe2PlossVal">0.0 dB</strong></label>
                    <input id="saUe2Ploss" type="range" min="0" max="240" step="5" value="0" />
                  </div>
                  <div class="field">
                    <label>DL RX Noise <strong id="saUe2NoiseVal">0 σ</strong></label>
                    <input id="saUe2Noise" type="range" min="0" max="250" step="5" value="0" />
                  </div>
                </div>
              </div>

              <div class="sa-chan-box">
                <div class="sa-chan-head">
                  <span>Shared gNB Uplink Receiver (RF Superposition UE1 + UE2)</span>
                  <span class="scope-meta" id="saGnbUlNoiseVal">0 σ</span>
                </div>
                <div class="field">
                  <label>gNB Antenna Thermal AWGN Noise (affects Near–Far UL SNR)</label>
                  <input id="saGnbUlNoise" type="range" min="0" max="200" step="5" value="0" />
                </div>
                <div class="scope-meta">
                  Shared air physics: gNB broadcasts identical DL OFDM to UE1 &amp; UE2; each UE receives through its own TDL channel + Path Loss + Noise. In UL, each UE passes through its own channel before summing at gNB.
                </div>
              </div>
            </div>
          </div>

          <!-- Pane C: gNB Layer Inspector & Filtered Log -->
          <div id="saPaneGnb" class="sa-pane" style="display:none">
            <div class="sa-gnb-stats" id="saGnbStats">
              <div class="kpi"><span class="kpi-label">RU RFSim</span><span id="saGnbKpiRu" class="kpi-val cyan">0 blk/s</span><span id="saGnbKpiRuSub" class="kpi-sub">15.36 Msps · 24 PRB</span></div>
              <div class="kpi"><span class="kpi-label">DU</span><span id="saGnbKpiDu" class="kpi-val">0 UEs</span><span class="kpi-sub">TDD 7D/2U · PF Sched</span></div>
              <div class="kpi"><span class="kpi-label">CU-CP (N2)</span><span id="saGnbKpiCucp" class="kpi-val">0 / 0</span><span class="kpi-sub">RRC · NGAP SCTP</span></div>
              <div class="kpi"><span class="kpi-label">CU-UP (N3)</span><span id="saGnbKpiCuup" class="kpi-val">0 / 0</span><span class="kpi-sub">SDAP · PDCP · GTP-U</span></div>
            </div>
            <div class="scope-header">
              <span class="scope-title" style="font-size:11px">gNB Layer-Filtered Log</span>
              <div class="mini-toggle" id="saGnbFilterGroup">
                <button class="mini-toggle-btn active" data-gnb-f="all">All</button>
                <button class="mini-toggle-btn" data-gnb-f="ru">RU</button>
                <button class="mini-toggle-btn" data-gnb-f="du">DU (PHY/MAC/RLC)</button>
                <button class="mini-toggle-btn" data-gnb-f="cucp">CU-CP (RRC/NGAP)</button>
                <button class="mini-toggle-btn" data-gnb-f="cuup">CU-UP (SDAP/GTP)</button>
              </div>
            </div>
            <div class="log-box sa-gnb-log" id="saGnbLog"></div>
          </div>

          <!-- Pane D: 5G Core (AMF / AUSF / SMF / UPF / DN) Inspector -->
          <div id="saPaneCore" class="sa-pane" style="display:none">
            <div class="sa-gnb-stats">
              <div class="kpi"><span class="kpi-label">AMF / N2</span><span id="saCoreKpiAmf" class="kpi-val">IDLE</span><span id="saCoreKpiN2" class="kpi-sub">0 UL / 0 DL</span></div>
              <div class="kpi"><span class="kpi-label">N3 GTP-U</span><span id="saCoreKpiN3" class="kpi-val">0 / 0</span><span id="saCoreKpiTun" class="kpi-sub">TUN0 0 · TUN1 0</span></div>
              <div class="kpi"><span class="kpi-label">UPF Hairpin</span><span id="saCoreKpiHp" class="kpi-val cyan">0 pkts</span><span id="saCoreKpiHpB" class="kpi-sub">0 B UE↔UE</span></div>
              <div class="kpi"><span class="kpi-label">Virtual DN</span><span id="saCoreKpiDn" class="kpi-val">10.60.0.1</span><span id="saCoreKpiDnP" class="kpi-sub">0 rx / 0 tx</span></div>
            </div>
            <table class="sa-teid-table">
              <thead>
                <tr><th>Subscriber</th><th>IMSI</th><th>IPv4</th><th>5GMM / 5GSM</th><th>UPF UL TEID</th><th>gNB DL TEID</th><th>QFI</th></tr>
              </thead>
              <tbody id="saTeidBody">
                <tr><td>UE1</td><td>2089900007487</td><td>10.60.0.2</td><td>DETACHED</td><td>0x1</td><td>—</td><td>9</td></tr>
                <tr><td>UE2</td><td>2089900007488</td><td>10.60.0.3</td><td>DETACHED</td><td>0x2</td><td>—</td><td>9</td></tr>
              </tbody>
            </table>
            <div class="scope-header" style="margin-top:4px">
              <span class="scope-title" style="font-size:11px">5G Core Call-Flow Inspector</span>
              <span class="scope-meta" id="saFlowCount">0 events</span>
            </div>
            <div class="sa-callflow" id="saCallFlow"></div>
          </div>
        </div>
      </section>
    `,this.flushLogs(),this.flushDataLog(),this.renderCallFlow()}selectNode(t){this.selectedNode=t,this.diagram.setSelected(t);const e=Ut[t];this.$("saInspTitle").textContent=e.title,this.$("saInspSub").textContent=e.subtitle,this.switchInspectorTab(e.tab,!1),t==="ue1"?this.setUeLogView("ue1"):t==="ue2"?this.setUeLogView("ue2"):t==="air-ue1"?(this.$("saCardAirUe1").classList.add("sa-chan-focus"),this.$("saCardAirUe2").classList.remove("sa-chan-focus")):t==="air-ue2"?(this.$("saCardAirUe2").classList.add("sa-chan-focus"),this.$("saCardAirUe1").classList.remove("sa-chan-focus")):t==="gnb-ru"?this.setGnbLogFilter("ru"):t==="gnb-du"?this.setGnbLogFilter("du"):t==="gnb-cucp"?this.setGnbLogFilter("cucp"):t==="gnb-cuup"&&this.setGnbLogFilter("cuup")}switchInspectorTab(t,e=!0){if(this.root.querySelectorAll("[data-insp-tab]").forEach(s=>{s.classList.toggle("active",s.dataset.inspTab===t)}),this.$("saPaneUe").style.display=t==="ue"?"":"none",this.$("saPaneAir").style.display=t==="air"?"":"none",this.$("saPaneGnb").style.display=t==="gnb"?"":"none",this.$("saPaneCore").style.display=t==="core"?"":"none",e){const s={ue:"ue1",air:"air-ue2",gnb:"gnb-du",core:"core-upf"};Ut[this.selectedNode].tab!==t&&this.selectNode(s[t])}}setUeLogView(t){this.ueLogView=t,this.$("saBtnLogUe1").classList.toggle("active",t==="ue1"),this.$("saBtnLogUe2").classList.toggle("active",t==="ue2"),this.$("saChipUe1").classList.toggle("active",t==="ue1"),this.$("saChipUe2").classList.toggle("active",t==="ue2"),this.flushLogs()}setGnbLogFilter(t){this.gnbLogFilter=t,this.root.querySelectorAll("[data-gnb-f]").forEach(e=>{e.classList.toggle("active",e.dataset.gnbF===t)}),this.flushLogs()}setDlSubMode(t){this.dlSubMode=t,this.root.querySelectorAll("[data-dl-sub]").forEach(e=>{e.classList.toggle("active",e.dataset.dlSub===t)}),this.renderScopes()}setUlSubMode(t){this.ulSubMode=t,this.root.querySelectorAll("[data-ul-sub]").forEach(e=>{e.classList.toggle("active",e.dataset.ulSub===t)}),this.renderScopes()}renderScopes(){const t=this.$("saDlSpecCanvas"),e=this.$("saUlSpecCanvas"),s=this.$("saDlSubCanvas"),n=this.$("saUlSubCanvas");if(this.lastDlSpec&&q(t,this.lastDlSpec,this.dlPeak,"#1e4b52","rgba(30, 75, 82, 0.14)",this.lastDlLabel,!1),this.lastUlSpec&&q(e,this.lastUlSpec,this.ulPeak,"#15803d","rgba(21, 128, 61, 0.14)",this.lastUlLabel,!1),this.dlSubMode==="waterfall")this.dlWaterfall.render(s,this.lastDlLabel);else if(this.dlConstIq&&this.dlConstIq.length>0)I(s,this.dlConstIq,this.dlConstIq.length>>1,this.dlConstQm,"7.2x FH DL · gNB TX PDSCH (Pre-Channel)","#1e4b52");else if(this.lastDlIq&&this.lastDlIqLen>=556){const o=J(this.lastDlIq,this.lastDlIqLen);I(s,o,o.length>>1,0,`${this.lastDlLabel} (OFDM)`,"#1e4b52")}else I(s,new Int16Array(0),0,0,this.lastDlLabel,"#1e4b52");if(this.ulSubMode==="waterfall")this.ulWaterfall.render(n,this.lastUlLabel);else if(this.ulConstIq&&this.ulConstIq.length>0)I(n,this.ulConstIq,this.ulConstIq.length>>1,this.ulConstQm,"7.2x FH UL · gNB RX PUSCH (Post-Channel)","#15803d");else if(this.lastUlIq&&this.lastUlIqLen>=556){const o=J(this.lastUlIq,this.lastUlIqLen);I(n,o,o.length>>1,0,`${this.lastUlLabel} (OFDM)`,"#15803d")}else I(n,new Int16Array(0),0,0,this.lastUlLabel,"#15803d")}syncChannelsToSab(){const t=parseInt(this.$("saUe1Model").value,10),e=parseInt(this.$("saUe1Ploss").value,10),s=parseInt(this.$("saUe1Noise").value,10),n=parseInt(this.$("saUe2Model").value,10),o=parseInt(this.$("saUe2Ploss").value,10),r=parseInt(this.$("saUe2Noise").value,10),a=parseInt(this.$("saGnbUlNoise").value,10);this.$("saUe1PlossVal").textContent=`${(e/10).toFixed(1)} dB`,this.$("saUe1NoiseVal").textContent=`${s} σ`,this.$("saUe1ChanTag").textContent=`${Lt[t]??"AWGN"} · ${(e/10).toFixed(1)} dB`,this.$("saUe2PlossVal").textContent=`${(o/10).toFixed(1)} dB`,this.$("saUe2NoiseVal").textContent=`${r} σ`,this.$("saUe2ChanTag").textContent=`${Lt[n]??"AWGN"} · ${(o/10).toFixed(1)} dB`,this.$("saGnbUlNoiseVal").textContent=`${a} σ`,this.rfCtrl&&(Atomics.store(this.rfCtrl,T.UE0_CHAN_MODEL,t),Atomics.store(this.rfCtrl,T.UE0_PLOSS_X10,e),Atomics.store(this.rfCtrl,T.UE0_NOISE_X100,s*100),Atomics.store(this.rfCtrl,T.UE1_CHAN_MODEL,n),Atomics.store(this.rfCtrl,T.UE1_PLOSS_X10,o),Atomics.store(this.rfCtrl,T.UE1_NOISE_X100,r*100),Atomics.store(this.rfCtrl,T.GNB_UL_NOISE_X100,a*100)),this.refreshDiagram()}applyChannelPreset(t,e,s,n,o,r,a){this.$("saUe1Model").value=String(t),this.$("saUe1Ploss").value=String(e),this.$("saUe1Noise").value=String(s),this.$("saUe2Model").value=String(n),this.$("saUe2Ploss").value=String(o),this.$("saUe2Noise").value=String(r),this.$("saGnbUlNoise").value=String(a),this.dlPeak.fill(0),this.ulPeak.fill(0),this.dlWaterfall.reset(),this.ulWaterfall.reset(),this.syncChannelsToSab()}bindEvents(){this.root.querySelectorAll("[data-insp-tab]").forEach(e=>{e.addEventListener("click",()=>this.switchInspectorTab(e.dataset.inspTab,!0))}),this.root.querySelectorAll("[data-gnb-f]").forEach(e=>{e.addEventListener("click",()=>this.setGnbLogFilter(e.dataset.gnbF))}),this.$("saBtnLogUe1").addEventListener("click",()=>this.setUeLogView("ue1")),this.$("saBtnLogUe2").addEventListener("click",()=>this.setUeLogView("ue2")),this.$("saChipUe1").addEventListener("click",()=>this.selectNode("ue1")),this.$("saChipUe2").addEventListener("click",()=>this.selectNode("ue2"));for(const e of["saUe1Model","saUe1Ploss","saUe1Noise","saUe2Model","saUe2Ploss","saUe2Noise","saGnbUlNoise"]){const s=this.$(e);s.addEventListener("input",()=>this.syncChannelsToSab()),s.addEventListener("change",()=>this.syncChannelsToSab())}this.$("saPresetClean").addEventListener("click",()=>this.applyChannelPreset(G.AWGN,0,0,G.AWGN,0,0,0)),this.$("saPresetNearFar").addEventListener("click",()=>this.applyChannelPreset(G.AWGN,0,15,G.TDLC,80,50,20)),this.$("saPresetBothTdl").addEventListener("click",()=>this.applyChannelPreset(G.TDLA,0,20,G.TDLC,60,45,20)),this.root.querySelectorAll("[data-dl-sub]").forEach(e=>{e.addEventListener("click",()=>this.setDlSubMode(e.dataset.dlSub))}),this.root.querySelectorAll("[data-ul-sub]").forEach(e=>{e.addEventListener("click",()=>this.setUlSubMode(e.dataset.ulSub))});const t=this.$("saTopology");t.addEventListener("change",()=>{this.dualUeMode=t.value==="dual",this.refreshDiagram()}),this.$("saBtnStart").addEventListener("click",()=>this.start()),this.$("saBtnStop").addEventListener("click",()=>this.stop()),this.$("saBtnUe1Ul").addEventListener("click",e=>{e.stopPropagation(),this.toggleUeUlStream(0)}),this.$("saBtnUe1Dl").addEventListener("click",e=>{e.stopPropagation(),this.toggleUeDlStream(0)}),this.$("saBtnUe2Ul").addEventListener("click",e=>{e.stopPropagation(),this.toggleUeUlStream(1)}),this.$("saBtnUe2Dl").addEventListener("click",e=>{e.stopPropagation(),this.toggleUeDlStream(1)})}requestRender(){this.renderScopes()}updateDataButtons(){this.$("saBtnUe1Ul").disabled=!this.ue1PduReady,this.$("saBtnUe1Dl").disabled=!this.ue1PduReady,this.$("saBtnUe2Ul").disabled=!this.ue2PduReady,this.$("saBtnUe2Dl").disabled=!this.ue2PduReady;const t=(this.ue1PduReady?1:0)+(this.dualUeMode&&this.ue2PduReady?1:0);this.$("saKpiUes").textContent=`${t} / ${this.dualUeMode?2:1}`,this.ue1PduReady&&this.ue2PduReady?this.$("saDataStatus").textContent="UE1 (10.60.0.2) & UE2 (10.60.0.3) PDU ACTIVE ✓":this.ue1PduReady?this.$("saDataStatus").textContent=this.dualUeMode?"UE1 ACTIVE (10.60.0.2) · Waiting for UE2...":"UE1 ACTIVE (10.60.0.2) ✓":this.$("saDataStatus").textContent="Waiting for PDU Sessions..."}appendDataLog(t){const e=new Date().toLocaleTimeString("fi-FI",{hour12:!1});this.dataLog.push(`[${e}] ${t}`),this.dataLog.length>120&&this.dataLog.shift(),this.flushDataLog()}flushDataLog(){const t=this.root.querySelector("#saDataLog");t&&(t.textContent=this.dataLog.join(`
`),t.scrollTop=t.scrollHeight)}renderCallFlow(){const t=this.root.querySelector("#saCallFlow");if(t){if(this.$("saFlowCount").textContent=`${this.callFlow.length} events`,this.callFlow.length===0){t.innerHTML='<div class="cf-empty">Click "Start 5G SA" to watch live NGAP, 5G-AKA, NAS &amp; UPF Hairpin signaling...</div>';return}t.innerHTML=this.callFlow.map(e=>{const s=e.dir==="UE↔UE"?"cf-hairpin":e.layer==="5G-AKA"?"cf-aka":e.layer==="GTP-U"||e.layer==="DN"?"cf-data":e.layer==="NAS"?"cf-nas":"cf-ngap",n=(e.tsMs/1e3).toFixed(2)+"s",o=B(e.dir),r=B(e.layer),a=B(e.summary),i=e.detail?` <span class="cf-det">(${B(e.detail)})</span>`:"";return`<div class="cf-row ${s}"><span class="cf-t">${n}</span><span class="cf-dir">${o}</span><span class="cf-layer">${r}</span><span class="cf-msg">${a}${i}</span></div>`}).join(""),t.scrollTop=t.scrollHeight}}refreshDiagram(){var L,C,v,g,f,P;const t=parseInt(this.$("saUe1Model").value,10),e=parseInt(this.$("saUe1Ploss").value,10)/10,s=parseInt(this.$("saUe1Noise").value,10),n=parseInt(this.$("saUe2Model").value,10),o=parseInt(this.$("saUe2Ploss").value,10)/10,r=parseInt(this.$("saUe2Noise").value,10),a=parseInt(this.$("saGnbUlNoise").value,10),i=this.coreCtrl?Atomics.load(this.coreCtrl,R.N2_UL_COUNT):0,p=this.coreCtrl?Atomics.load(this.coreCtrl,R.N2_DL_COUNT):0,c=this.coreCtrl?Atomics.load(this.coreCtrl,R.N3_UL_PKTS):0,l=this.coreCtrl?Atomics.load(this.coreCtrl,R.N3_DL_PKTS):0,u=this.rfCtrl?Atomics.load(this.rfCtrl,T.ACTIVE_UES):0,b=(L=this.coreSnap)==null?void 0:L.ues[0],x=(C=this.coreSnap)==null?void 0:C.ues[1];this.diagram.update({running:this.running,dualUeMode:this.dualUeMode,amfState:((v=this.coreSnap)==null?void 0:v.amfState)??"INIT",ue1State:(b==null?void 0:b.state)??"DETACHED",ue2State:(x==null?void 0:x.state)??"DETACHED",ue1Sinr:this.ue1SinrText,ue2Sinr:this.ue2SinrText,ue1SinrDb:this.ue1SinrDb,ue2SinrDb:this.ue2SinrDb,ue1ChanLabel:xt[t]??"AWGN / Clean",ue1ChanParams:`PL ${e.toFixed(1)} dB · Noise ${s} σ`,ue2ChanLabel:xt[n]??"AWGN / Clean",ue2ChanParams:`PL ${o.toFixed(1)} dB · Noise ${r} σ`,gnbUlNoise:a,ruBlkRate:this.lastBlkRate,activeUes:u,n2Ul:i,n2Dl:p,n3Ul:c,n3Dl:l,hairpinPkts:((g=this.coreSnap)==null?void 0:g.hairpinPkts)??0,dnRxPkts:((f=this.coreSnap)==null?void 0:f.dnRxPkts)??0,dnTxPkts:((P=this.coreSnap)==null?void 0:P.dnTxPkts)??0,ue1DlTeid:(b==null?void 0:b.gnbDlTeid)??0,ue2DlTeid:(x==null?void 0:x.gnbDlTeid)??0})}refreshUeChips(){var s,n,o,r;const t=((n=(s=this.coreSnap)==null?void 0:s.ues[0])==null?void 0:n.state)??(this.running?"SYNCING":"DETACHED"),e=((r=(o=this.coreSnap)==null?void 0:o.ues[1])==null?void 0:r.state)??(this.running?this.ue2Spawned?"SYNCING":"QUEUED":"DETACHED");this.$("saChipUe1Info").textContent=`${t} · ${this.ue1SinrText||"IMSI …7487"}${this.ue1HarqText!=="—"?" · "+this.ue1HarqText:""}`,this.$("saChipUe2Info").textContent=this.dualUeMode?`${e} · ${this.ue2SinrText||"IMSI …7488"}${this.ue2HarqText!=="—"?" · "+this.ue2HarqText:""}`:"DISABLED"}updateCoreSnapshot(t){this.coreSnap=t;const e=t.ues[0],s=t.ues[1];this.refreshUeChips(),e&&e.state==="PDU_ACTIVE"&&this.ue1TunUp&&!this.ue1PduReady&&(this.ue1PduReady=!0,this.updateDataButtons()),s&&this.dualUeMode&&s.state==="PDU_ACTIVE"&&this.ue2TunUp&&!this.ue2PduReady&&(this.ue2PduReady=!0,this.updateDataButtons(),this.appendDataLog("✓ Both UE1 (10.60.0.2) & UE2 (10.60.0.3) PDU ACTIVE — toggle UL / DL UDP streams above.")),this.$("saCoreKpiAmf").textContent=t.amfState==="NG_SETUP_DONE"?"NG SETUP ✓":"INIT",this.$("saCoreKpiAmf").className=`kpi-val ${t.amfState==="NG_SETUP_DONE"?"pass":"amber"}`,this.$("saCoreKpiHp").textContent=`${t.hairpinPkts} pkts`,this.$("saCoreKpiHpB").textContent=`${t.hairpinBytes} B UE↔UE`,this.$("saCoreKpiDnP").textContent=`${t.dnRxPkts} rx / ${t.dnTxPkts} tx`;const n=this.root.querySelector("#saTeidBody");n&&(n.innerHTML=t.ues.map(o=>{const r=o.state==="PDU_ACTIVE"?"pass":o.state==="DETACHED"?"":"amber",a=o.gnbDlTeid>0?`0x${o.gnbDlTeid.toString(16)}`:"—";return`<tr><td><strong>${B(o.label)}</strong></td><td>${B(o.imsi)}</td><td>${B(o.ueIp)}</td><td class="${r}">${B(o.state)}</td><td>0x${o.upfUlTeid.toString(16)}</td><td>${a}</td><td>${o.qfi}</td></tr>`}).join("")),this.refreshDiagram()}matchesGnbFilter(t){return this.gnbLogFilter==="all"?!0:this.gnbLogFilter==="ru"?/\[(HW|PHY|WASM-RFSIM)\]/.test(t)||t.includes("RU "):this.gnbLogFilter==="du"?/\[(NR_PHY|NR_MAC|MAC|RLC|PHY)\]/.test(t):this.gnbLogFilter==="cucp"?/\[(NR_RRC|RRC|NGAP|SCTP|GNB_APP)\]/.test(t):this.gnbLogFilter==="cuup"?/\[(SDAP|PDCP|GTPU|WASM-GTPU)\]/.test(t):!0}appendLog(t,e){const s=e.replace(/\x1b\[[0-9;]*m/g,""),n=t==="gnb"?this.gnbLogs:t==="ue1"?this.ue1Logs:this.ue2Logs;if(n.push(s),n.length>140&&n.shift(),t==="ue1"||t==="ue2"){const o=s.match(/SSB 0 SINR ([-\d.]+) dB RSRP ([-\d.]+) dBm/);if(o){const a=parseFloat(o[1]),i=`SINR ${o[1]} dB · ${o[2]} dBm`;t==="ue1"?(this.ue1SinrDb=a,this.ue1SinrText=i):(this.ue2SinrDb=a,this.ue2SinrText=i),this.refreshUeChips()}const r=s.match(/DL harq:\s*([\d/]+)/);r&&(t==="ue1"?this.ue1HarqText=`DL ${r[1]}`:this.ue2HarqText=`DL ${r[1]}`,this.refreshUeChips())}this.flushLogs()}flushLogs(){const t=this.root.querySelector("#saGnbLog");if(t){const s=this.gnbLogs.filter(n=>this.matchesGnbFilter(n));t.textContent=s.length>0?s.join(`
`):`(No gNB log lines matching filter "${this.gnbLogFilter}" yet)`,t.scrollTop=t.scrollHeight}const e=this.root.querySelector("#saUeLogActive");if(e){const s=this.ueLogView==="ue1"?this.ue1Logs:this.ue2Logs;e.textContent=s.join(`
`),e.scrollTop=e.scrollHeight}}sendUeUlLoadPacket(t){if(!this.coreSab||!(t===0?this.ue1PduReady:this.ue2PduReady))return!1;const s=t===0?X.TUN_TX:X.TUN1_TX;if(te(this.coreSab,s)>=12)return!1;const n=++this.ulTxSeq[t],o=t===0?oe:re,r=new Uint8Array(1200),a=new TextEncoder().encode(`ULOAD#${n}|`);r.set(a,0);for(let c=a.length;c<r.length;c++)r[c]=c+n&127;const i=ne(o,ae,46e3+(n&4095),5003,r),p=ee(this.coreSab,s,i,1);return p&&n%15===0&&this.diagram.triggerPulse(t===0?"dn-ue1":"dn-ue2"),p}toggleUeUlStream(t){const e=this.$(t===0?"saBtnUe1Ul":"saBtnUe2Ul"),s=t===0?"UE1":"UE2";if(this.ulStreamTimers[t]!==null){window.clearInterval(this.ulStreamTimers[t]),this.ulStreamTimers[t]=null,e.textContent="▶ UL Stream",e.classList.remove("primary"),this.appendDataLog(`[${s} UL] Stopped UDP UL stream.`);return}e.textContent="⏹ UL Stream",e.classList.add("primary"),this.appendDataLog(`[${s} UL] Started wideband UDP UL stream (1200 B/pkt → DN:5003).`),this.ulStreamTimers[t]=window.setInterval(()=>{if(this.running)for(let n=0;n<3&&this.sendUeUlLoadPacket(t);n++);},25)}toggleUeDlStream(t){var o;const e=this.$(t===0?"saBtnUe1Dl":"saBtnUe2Dl"),s=t===0?"UE1":"UE2",n=!this.dlStreamOn[t];this.dlStreamOn[t]=n,e.textContent=n?"⏹ DL Stream":"▶ DL Stream",e.classList.toggle("accent",n),(o=this.coreWorker)==null||o.postMessage({type:"dlStream",ueSlot:t,active:n}),this.appendDataLog(n?`[${s} DL] Started wideband UDP DL stream (DN → ${s}:5002, 1200 B/pkt).`:`[${s} DL] Stopped UDP DL stream.`)}stopAllStreams(){var t;for(const e of[0,1]){this.ulStreamTimers[e]!==null&&(window.clearInterval(this.ulStreamTimers[e]),this.ulStreamTimers[e]=null),this.dlStreamOn[e]=!1,(t=this.coreWorker)==null||t.postMessage({type:"dlStream",ueSlot:e,active:!1});const s=this.$(e===0?"saBtnUe1Ul":"saBtnUe2Ul"),n=this.$(e===0?"saBtnUe1Dl":"saBtnUe2Dl");s.textContent="▶ UL Stream",s.classList.remove("primary"),n.textContent="▶ DL Stream",n.classList.remove("accent")}}spawnUe2(){!this.running||this.ue2Spawned||!this.rfsimSab||!this.coreSab||(this.ue2Spawned=!0,this.appendLog("ue2","[UE2 · 10.60.0.3] Spawning second nrUE worker (IMSI 2089900007488)..."),this.appendDataLog("[SYS] Spawning UE2 (IMSI 2089900007488) while UE1 stays connected..."),this.ue2Worker=new Worker(new URL(""+new URL("ue.worker-DmZ8fIUR.js",import.meta.url).href,import.meta.url),{type:"module"}),this.ue2Worker.onmessage=t=>{const e=t.data;e.type==="log"?this.appendLog("ue2",e.line):e.type==="error"?this.appendLog("ue2",`[ERROR] ${e.message}`):e.type==="exited"&&this.appendLog("ue2",`[UE2] Exited (rc=${e.rc})`)},this.ue2Worker.postMessage({type:"start",mode:"sa",ueIndex:1,imsi:"2089900007488",sab:this.rfsimSab,coreSab:this.coreSab}))}start(){if(this.running)return;if(!window.crossOriginIsolated){this.appendLog("gnb","[ERROR] Cross-Origin Isolation (COOP/COEP) required for SharedArrayBuffer!");return}const t=this.$("saTopology");this.dualUeMode=t.value==="dual",t.disabled=!0,this.running=!0,this.runId++,this.ue2Spawned=!1,this.ue1TunUp=!1,this.ue2TunUp=!1,this.ue1PduReady=!1,this.ue2PduReady=!1,this.coreSnap=null,this.ue1SinrText="",this.ue2SinrText="",this.ue1SinrDb=null,this.ue2SinrDb=null,this.ue1HarqText="—",this.ue2HarqText="—",this.lastBlkRate=0,this.lastN3UlBytes=0,this.lastN3DlBytes=0,this.lastRateTime=performance.now(),this.dlRxPkts=[0,0],this.ulTxSeq=[0,0],this.startPerfMs=performance.now(),this.$("saKpiDlRate").textContent="0 kbps",this.$("saKpiUlRate").textContent="0 kbps",this.$("saKpiUes").textContent=`0 / ${this.dualUeMode?2:1}`,this.dlPeak.fill(0),this.ulPeak.fill(0),this.dlWaterfall.reset(),this.ulWaterfall.reset(),this.lastDlTapSeq=-1,this.lastUlTapSeq=-1,this.lastDlConstSeq=-1,this.lastUlConstSeq=-1,this.dlConstIq=null,this.ulConstIq=null,this.lastDlSpec=null,this.lastDlIq=null,this.lastDlIqLen=0,this.lastUlSpec=null,this.lastUlIq=null,this.lastUlIqLen=0,this.lastSlots=0,this.lastPollTime=performance.now(),this.callFlow=[],this.dataLog=[this.dualUeMode?"[UE-APP] Booting Multi-UE Mini-5GC + gNB SA + UE1 (UE2 spawns right after UE1 attaches)...":"[UE-APP] Booting Mini-5GC + gNB SA + UE1..."],this.gnbLogs=["[gNB SA] Allocating 24 MB Multi-UE RFSim SAB + 4 MB Core SAB..."],this.ue1Logs=["[UE1 · 10.60.0.2] Starting SA initial SSB/MIB/SIB1 sync..."],this.ue2Logs=[this.dualUeMode?"[UE2 · 10.60.0.3] Queued — connects automatically right after UE1 attaches":"[UE2 · 10.60.0.3] Disabled in Single-UE mode"],this.flushLogs(),this.flushDataLog(),this.renderCallFlow(),this.updateDataButtons(),this.rfsimSab=new SharedArrayBuffer(Pt),this.rfCtrl=new Int32Array(this.rfsimSab,0,128),Atomics.store(this.rfCtrl,T.MAGIC,yt),this.syncChannelsToSab(),this.coreSab=new SharedArrayBuffer(Jt),this.coreCtrl=new Int32Array(this.coreSab,0,128),Atomics.store(this.coreCtrl,R.MAGIC,Zt),this.$("saBtnStart").disabled=!0,this.$("saBtnStop").disabled=!1,this.coreWorker=new Worker(new URL(""+new URL("core5g.worker-DRs1O0aP.js",import.meta.url).href,import.meta.url),{type:"module"}),this.gnbWorker=new Worker(new URL(""+new URL("gnb.worker-Cdrw9qXg.js",import.meta.url).href,import.meta.url),{type:"module"}),this.ue1Worker=new Worker(new URL(""+new URL("ue.worker-DmZ8fIUR.js",import.meta.url).href,import.meta.url),{type:"module"}),this.coreWorker.onmessage=e=>{const s=e.data;if(s.type==="event"){const n=s.event;this.callFlow.push(n),this.callFlow.length>160&&this.callFlow.shift(),this.renderCallFlow(),n.dir==="UE↔UE"?this.diagram.triggerPulse("hairpin"):n.layer==="NGAP"||n.layer==="NAS"||n.layer==="5G-AKA"?this.diagram.triggerPulse("n2"):(n.layer==="DN"||n.layer==="GTP-U")&&this.diagram.triggerPulse(n.summary.includes("UE2")?"dn-ue2":"dn-ue1"),s.snapshot&&this.updateCoreSnapshot(s.snapshot)}else s.type==="snapshot"&&this.updateCoreSnapshot(s.snapshot)},this.gnbWorker.onmessage=e=>{const s=e.data;s.type==="log"?this.appendLog("gnb",s.line):s.type==="error"?this.appendLog("gnb",`[ERROR] ${s.message}`):s.type==="exited"&&this.appendLog("gnb",`[gNB SA] Exited (rc=${s.rc})`)},this.ue1Worker.onmessage=e=>{const s=e.data;s.type==="log"?this.appendLog("ue1",s.line):s.type==="error"?this.appendLog("ue1",`[ERROR] ${s.message}`):s.type==="exited"&&this.appendLog("ue1",`[UE1] Exited (rc=${s.rc})`)},this.coreWorker.postMessage({type:"start",coreSab:this.coreSab}),this.gnbWorker.postMessage({type:"start",mode:"sa",sab:this.rfsimSab,coreSab:this.coreSab}),this.ue1Worker.postMessage({type:"start",mode:"sa",ueIndex:0,imsi:"2089900007487",sab:this.rfsimSab,coreSab:this.coreSab}),this.refreshUeChips(),this.refreshDiagram(),this.pollTimer=window.setInterval(()=>this.pollTelemetry(),33)}stop(){if(!this.running)return;if(this.running=!1,this.ue1PduReady=!1,this.ue2PduReady=!1,this.updateDataButtons(),this.stopAllStreams(),this.pollTimer!==null&&(window.clearInterval(this.pollTimer),this.pollTimer=null),this.rfCtrl){Atomics.store(this.rfCtrl,T.STOP_FLAG,1);for(const o of[T.STOP_FLAG,T.CFG_READY,T.GNB_READY,T.UE_CONNECTED,T.GNB_ACK,T.UE1_CONNECTED,T.UE1_GNB_ACK,T.DL_WRITE_POS,T.DL_READ_POS,T.UL_WRITE_POS,T.UL_READ_POS,T.UE1_DL_WRITE_POS,T.UE1_DL_READ_POS,T.UE1_UL_WRITE_POS,T.UE1_UL_READ_POS])Atomics.notify(this.rfCtrl,o)}this.coreSab&&se(this.coreSab);const t=this.coreWorker,e=this.gnbWorker,s=this.ue1Worker,n=this.ue2Worker;this.coreWorker=null,this.gnbWorker=null,this.ue1Worker=null,this.ue2Worker=null,t==null||t.postMessage({type:"stop"}),window.setTimeout(()=>{t==null||t.terminate(),e==null||e.terminate(),s==null||s.terminate(),n==null||n.terminate()},1e3),this.$("saTopology").disabled=!1,this.$("saBtnStart").disabled=!1,this.$("saBtnStop").disabled=!0,this.$("saCoreKpiAmf").textContent="STOPPED",this.$("saCoreKpiAmf").className="kpi-val",this.diagram.clearPulses(),this.refreshUeChips(),this.refreshDiagram()}handleIncomingUePacket(t,e){const s=le(e),n=t===0?"UE1":"UE2";s&&s.protocol===17&&(this.dlRxPkts[t]++,this.dlRxPkts[t]%25===0&&(this.appendDataLog(`[${n} DL] ✓ Received ${this.dlRxPkts[t]} UDP packets (${(this.dlRxPkts[t]*s.payload.length/1024).toFixed(0)} kB)`),this.diagram.triggerPulse(t===0?"dn-ue1":"dn-ue2")))}pollTelemetry(){if(!this.rfsimSab||!this.rfCtrl||!this.coreSab||!this.coreCtrl)return;if(!this.ue1TunUp&&Atomics.load(this.coreCtrl,R.UE_TUN_UP)===1){this.ue1TunUp=!0;const g=this.runId,f=St(Atomics.load(this.coreCtrl,R.UE_IPV4_BE));this.appendDataLog(`✓ UE1 Virtual TUN UP: ${f}`),window.setTimeout(()=>{!this.running||this.runId!==g||(this.ue1PduReady=!0,this.updateDataButtons())},200)}if(this.dualUeMode&&!this.ue2Spawned&&(this.ue1TunUp||performance.now()-this.startPerfMs>5e3)&&this.spawnUe2(),this.dualUeMode&&!this.ue2TunUp&&Atomics.load(this.coreCtrl,R.UE1_TUN_UP)===1){this.ue2TunUp=!0;const g=this.runId,f=St(Atomics.load(this.coreCtrl,R.UE1_IPV4_BE));this.appendDataLog(`✓ UE2 Virtual TUN UP: ${f}`),window.setTimeout(()=>{!this.running||this.runId!==g||(this.ue2PduReady=!0,this.updateDataButtons())},250)}for(let g=0;g<32;g++){const f=mt(this.coreSab,X.TUN_RX);if(!f)break;this.handleIncomingUePacket(0,f.data)}for(let g=0;g<32;g++){const f=mt(this.coreSab,X.TUN1_RX);if(!f)break;this.handleIncomingUePacket(1,f.data)}const t=Atomics.load(this.coreCtrl,R.N2_UL_COUNT),e=Atomics.load(this.coreCtrl,R.N2_DL_COUNT),s=Atomics.load(this.coreCtrl,R.N3_UL_PKTS),n=Atomics.load(this.coreCtrl,R.N3_DL_PKTS),o=Atomics.load(this.coreCtrl,R.TUN_TX_PKTS)+Atomics.load(this.coreCtrl,R.TUN_RX_PKTS),r=Atomics.load(this.coreCtrl,R.TUN1_TX_PKTS)+Atomics.load(this.coreCtrl,R.TUN1_RX_PKTS),a=Atomics.load(this.rfCtrl,T.ACTIVE_UES),i=Atomics.load(this.rfCtrl,T.GNB_TX_BLOCKS),p=Atomics.load(this.rfCtrl,T.GNB_TX_PWR_X10)/10,c=performance.now(),l=(c-this.lastPollTime)/1e3;l>=.4&&(this.lastBlkRate=Math.round(Math.max(0,(i-this.lastSlots)/l)),this.lastSlots=i,this.lastPollTime=c,this.$("saKpiSpeed").textContent=`${this.lastBlkRate} blk/s`);const u=(c-this.lastRateTime)/1e3;if(u>=.8){const g=Atomics.load(this.coreCtrl,R.N3_UL_BYTES),f=Atomics.load(this.coreCtrl,R.N3_DL_BYTES),P=Math.max(0,Math.round((g-this.lastN3UlBytes)*8/(u*1e3))),S=Math.max(0,Math.round((f-this.lastN3DlBytes)*8/(u*1e3)));this.lastN3UlBytes=g,this.lastN3DlBytes=f,this.lastRateTime=c,this.$("saKpiUlRate").textContent=`${P} kbps`,this.$("saKpiDlRate").textContent=`${S} kbps`}this.$("saGnbKpiRu").textContent=`${this.lastBlkRate} blk/s`,this.$("saGnbKpiRuSub").textContent=p>-90?`TX ${p.toFixed(1)} dB · 24 PRB`:"15.36 Msps · 24 PRB",this.$("saGnbKpiDu").textContent=`${a} UE${a===1?"":"s"}`,this.$("saGnbKpiCucp").textContent=`${t}↑ / ${e}↓`,this.$("saGnbKpiCuup").textContent=`${s}↑ / ${n}↓`,this.$("saCoreKpiN2").textContent=`${t} UL / ${e} DL`,this.$("saCoreKpiN3").textContent=`${s} / ${n}`,this.$("saCoreKpiTun").textContent=`TUN0 ${o} · TUN1 ${r}`,this.refreshDiagram();let b=!1;const x=Atomics.load(this.rfCtrl,T.GNB_DL_CONST_SEQ);if(x!==this.lastDlConstSeq&&x>0){this.lastDlConstSeq=x;const g=Atomics.load(this.rfCtrl,T.GNB_DL_CONST_LEN),f=Math.min(z,g&65535);this.dlConstQm=g>>>16&255,f>0&&(this.dlConstIq=new Int16Array(f*2),this.dlConstIq.set(new Int16Array(this.rfsimSab,$.GNB_DL_CONST_TAP,f*2)),this.dlSubMode==="constellation"&&(b=!0))}const L=Atomics.load(this.rfCtrl,T.GNB_UL_CONST_SEQ);if(L!==this.lastUlConstSeq&&L>0){this.lastUlConstSeq=L;const g=Atomics.load(this.rfCtrl,T.GNB_UL_CONST_LEN),f=Math.min(z,g&65535);this.ulConstQm=g>>>16&255,f>0&&(this.ulConstIq=new Int16Array(f*2),this.ulConstIq.set(new Int16Array(this.rfsimSab,$.GNB_UL_CONST_TAP,f*2)),this.ulSubMode==="constellation"&&(b=!0))}const C=Atomics.load(this.rfCtrl,T.DL_TAP_SEQ);if(C!==this.lastDlTapSeq&&C>0){this.lastDlTapSeq=C;const g=Math.min(Q,Atomics.load(this.rfCtrl,T.DL_TAP_LEN));if(g>=512){const f=new Int16Array(g*2);f.set(new Int16Array(this.rfsimSab,$.DL_TAP,g*2));const P=j(f,g);for(let S=0;S<512;S++)this.dlPeak[S]=Math.max(this.dlPeak[S]-.25,P[S]);this.dlWaterfall.push(P),this.lastDlSpec=P,this.lastDlIq=f,this.lastDlIqLen=g,this.lastDlLabel=`7.2x FH DL · gNB TX (${a} UE)`,b=!0}}const v=Atomics.load(this.rfCtrl,T.UL_TAP_SEQ);if(v!==this.lastUlTapSeq&&v>0){this.lastUlTapSeq=v;const g=Math.min(Q,Atomics.load(this.rfCtrl,T.UL_TAP_LEN));if(g>=512){const f=new Int16Array(g*2);f.set(new Int16Array(this.rfsimSab,$.UL_TAP,g*2));const P=j(f,g);for(let S=0;S<512;S++)this.ulPeak[S]=Math.max(this.ulPeak[S]-.25,P[S]);this.ulWaterfall.push(P),this.lastUlSpec=P,this.lastUlIq=f,this.lastUlIqLen=g,this.lastUlLabel=a>=2?"7.2x FH UL · gNB RX (UE1 + UE2)":"7.2x FH UL · gNB RX (UE1)",b=!0}}b&&this.renderScopes()}}const ce={off:"#475569",warn:"#f59e0b",cyan:"#22d3ee",ok:"#10b981",err:"#ef4444",purple:"#a78bfa"},he={off:"#334155",warn:"#f59e0b",cyan:"#22d3ee",ok:"#10b981",err:"#ef4444",purple:"#a78bfa"};function Ct(d,t,e){return!e||!t?"off":d==="PDU_ACTIVE"?"ok":d==="REGISTERED"?"cyan":"warn"}function vt(d,t){return t?d===null?"cyan":d>=18?"ok":d>=8?"warn":"err":"off"}class pe{constructor(t,e,s="ue1"){h(this,"container");h(this,"onSelect");h(this,"selected","ue1");h(this,"pulseTimers",new Map);this.container=t,this.onSelect=e,this.selected=s,this.renderSvg(),this.bindClicks(),this.setSelected(s)}q(t){return this.container.querySelector(`#${t}`)}setText(t,e){const s=this.q(t);s&&s.textContent!==e&&(s.textContent=e)}setLed(t,e){const s=this.q(t);s&&s.setAttribute("fill",ce[e])}setStroke(t,e){const s=this.q(t);s&&s.setAttribute("stroke",he[e])}renderSvg(){this.container.innerHTML=`
      <svg class="bd-svg" viewBox="0 0 1200 310" preserveAspectRatio="xMidYMid meet" role="img" aria-label="5G NR RAN and Core Block Diagram">
        <defs>
          <!-- Nordic ink & watercolor filters inspired by kavierim.github.io -->
          <filter id="ink-line" x="-6%" y="-12%" width="112%" height="124%">
            <feTurbulence type="fractalNoise" baseFrequency="0.055" numOctaves="2" seed="7" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.9" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
          <filter id="wc-soft" x="-20%" y="-30%" width="140%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="2" seed="11" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.5" xChannelSelector="R" yChannelSelector="G" result="disp"/>
            <feGaussianBlur in="disp" stdDeviation="4.2"/>
          </filter>
          <radialGradient id="wash-teal" cx="35%" cy="35%" r="75%">
            <stop offset="0%" stop-color="rgba(30,75,82,0.06)"/>
            <stop offset="65%" stop-color="rgba(30,75,82,0.13)"/>
            <stop offset="100%" stop-color="rgba(30,75,82,0.18)"/>
          </radialGradient>
          <radialGradient id="wash-rust" cx="35%" cy="35%" r="75%">
            <stop offset="0%" stop-color="rgba(155,82,44,0.05)"/>
            <stop offset="65%" stop-color="rgba(155,82,44,0.12)"/>
            <stop offset="100%" stop-color="rgba(155,82,44,0.18)"/>
          </radialGradient>
          <radialGradient id="wash-idle" cx="40%" cy="35%" r="80%">
            <stop offset="0%" stop-color="rgba(255,253,248,0.94)"/>
            <stop offset="100%" stop-color="rgba(235,229,217,0.72)"/>
          </radialGradient>
        </defs>

        <!-- Soft watercolor backdrop blooms & faint architectural drafting lines -->
        <g filter="url(#wc-soft)" opacity="0.72" pointer-events="none">
          <ellipse cx="145" cy="158" rx="145" ry="118" fill="rgba(30,75,82,0.075)"/>
          <ellipse cx="325" cy="166" rx="135" ry="112" fill="rgba(155,82,44,0.065)"/>
          <ellipse cx="640" cy="162" rx="220" ry="125" fill="rgba(30,75,82,0.08)"/>
          <ellipse cx="1025" cy="166" rx="175" ry="118" fill="rgba(155,82,44,0.075)"/>
        </g>
        <g stroke="rgba(23,27,30,0.06)" stroke-width="0.7" pointer-events="none">
          <path d="M 12 92 H 1188"/>
          <path d="M 12 236 H 1188"/>
          <path d="M 207 18 V 302"/>
          <path d="M 412 18 V 302"/>
          <path d="M 867 18 V 302"/>
        </g>

        <!-- ==================== Subtle Domain Labels (no heavy boxes) ==================== -->
        <text x="20" y="24" class="bd-zone-title">UE TERMINALS</text>
        <text x="310" y="24" text-anchor="middle" class="bd-zone-title">RF CHANNEL (Uu · B78)</text>
        <text x="434" y="24" class="bd-zone-title">gNB · 7.2x / F1 SPLIT</text>
        <text x="890" y="24" class="bd-zone-title">MINI-5GC</text>

        <!-- ==================== Base Interface Links ==================== -->
        <!-- Direct RF Channel Wires: UE1 -> RU and UE2 -> RU -->
        <path id="bdLinkUu1" d="M 186 96 C 280 96, 340 112, 434 112" class="bd-link" />
        <path id="bdLinkUu2" d="M 186 240 C 280 240, 340 220, 434 220" class="bd-link" />

        <!-- RU <-> DU (7.2x Fronthaul) -->
        <path id="bdLinkFh" d="M 550 166 L 578 166" class="bd-link" />
        <text x="564" y="144" text-anchor="middle" class="bd-if-label">7.2x</text>

        <!-- gNB-DU <-> CU-CP (F1-C) and CU-UP (F1-U) -->
        <path id="bdLinkF1c" d="M 702 108 L 732 94" class="bd-link" />
        <text x="717" y="92" text-anchor="middle" class="bd-if-label">F1-C</text>
        <path id="bdLinkF1u" d="M 702 224 L 732 236" class="bd-link" />
        <text x="717" y="223" text-anchor="middle" class="bd-if-label">F1-U</text>

        <!-- CU-CP <-> CU-UP (E1) -->
        <path id="bdLinkE1" d="M 788 148 L 788 184" class="bd-link bd-link-dashed" />
        <text x="802" y="170" class="bd-if-label">E1</text>

        <!-- N2 (CU-CP <-> AMF) -->
        <path id="bdLinkN2" d="M 844 94 L 890 94" class="bd-link" />
        <text x="867" y="86" text-anchor="middle" class="bd-if-label bd-if-cp">N2</text>
        <text x="867" y="106" text-anchor="middle" class="bd-if-sub">NGAP</text>

        <!-- N3 (CU-UP <-> UPF) -->
        <path id="bdLinkN3" d="M 844 236 L 890 236" class="bd-link" />
        <text x="867" y="228" text-anchor="middle" class="bd-if-label bd-if-up">N3</text>
        <text x="867" y="248" text-anchor="middle" class="bd-if-sub">GTP-U</text>

        <!-- N11 (AMF <-> SMF) -->
        <path id="bdLinkN11" d="M 1032 94 L 1058 94" class="bd-link bd-link-dashed" />
        <text x="1045" y="86" text-anchor="middle" class="bd-if-label">N11</text>

        <!-- N4 (SMF <-> UPF) -->
        <path id="bdLinkN4" d="M 1118 148 L 1118 164 L 962 164 L 962 184" class="bd-link bd-link-dashed" />
        <text x="1045" y="160" text-anchor="middle" class="bd-if-label">N4 (PFCP)</text>

        <!-- N6 (UPF <-> Virtual DN) -->
        <path id="bdLinkN6" d="M 1032 236 L 1058 236" class="bd-link" />
        <text x="1045" y="228" text-anchor="middle" class="bd-if-label bd-if-up">N6</text>

        <!-- ==================== Animated Traffic Pulse Overlays ==================== -->
        <!-- N2 Signaling Pulse -->
        <path id="bdPulseN2" d="M 702 108 L 732 94 L 890 94 L 1058 94" class="bd-pulse bd-pulse-n2" />

        <!-- UE1 -> DN Data Pulse -->
        <path id="bdPulseDn1" d="M 186 96 C 280 96, 340 112, 434 112 L 578 166 L 702 224 L 732 236 L 1058 236" class="bd-pulse bd-pulse-dn" />

        <!-- UE2 -> DN Data Pulse -->
        <path id="bdPulseDn2" d="M 186 240 C 280 240, 340 220, 434 220 L 578 166 L 702 224 L 732 236 L 1058 236" class="bd-pulse bd-pulse-dn" />

        <!-- UE1 <-> UE2 UPF Hairpin Pulse (U-turn at UPF!) -->
        <path id="bdPulseHairpin" d="M 186 96 C 280 96, 340 112, 434 112 L 578 166 L 732 236 L 948 236 C 980 236, 980 264, 948 264 L 732 264 L 578 186 L 434 220 C 340 220, 280 240, 186 240" class="bd-pulse bd-pulse-hairpin" />

        <!-- ==================== Clickable RAN & Core Nodes ==================== -->

        <!-- UE1 -->
        <g class="bd-node" data-node="ue1">
          <rect x="20" y="38" width="166" height="118" rx="0" class="bd-box bd-box-ue1" />
          <circle id="bdLedUe1" cx="34" cy="54" r="4.5" fill="#475569" />
          <text x="45" y="58" class="bd-title">UE1 · nrUE #1</text>
          <text x="30" y="75" class="bd-sub">IPv4 10.60.0.2 · TUN0</text>
          <rect x="28" y="83" width="150" height="22" rx="0" class="bd-stack-pill" />
          <text x="103" y="97" text-anchor="middle" class="bd-stack-txt">NAS · RRC · SDAP · PDCP · PHY</text>
          <text id="bdUe1State" x="30" y="123" class="bd-metric">DETACHED</text>
          <text id="bdUe1Rf" x="30" y="141" class="bd-sub">IMSI 2089900007487</text>
        </g>

        <!-- UE2 -->
        <g class="bd-node" data-node="ue2" id="bdNodeUe2">
          <rect x="20" y="182" width="166" height="118" rx="0" class="bd-box bd-box-ue2" />
          <circle id="bdLedUe2" cx="34" cy="198" r="4.5" fill="#475569" />
          <text x="45" y="202" class="bd-title">UE2 · nrUE #2</text>
          <text x="30" y="219" class="bd-sub">IPv4 10.60.0.3 · TUN1</text>
          <rect x="28" y="227" width="150" height="22" rx="0" class="bd-stack-pill" />
          <text x="103" y="241" text-anchor="middle" class="bd-stack-txt">NAS · RRC · SDAP · PDCP · PHY</text>
          <text id="bdUe2State" x="30" y="267" class="bd-metric">DETACHED</text>
          <text id="bdUe2Rf" x="30" y="285" class="bd-sub">IMSI 2089900007488</text>
        </g>

        <!-- Air Channel UE1 (Wire Label — click to edit channel) -->
        <g class="bd-node bd-wire-node" data-node="air-ue1">
          <rect x="206" y="54" width="208" height="44" fill="transparent" />
          <circle id="bdLedCh1" cx="222" cy="70" r="3.5" fill="#475569" />
          <text x="232" y="74" class="bd-wire-title">Uu₁ · <tspan id="bdCh1Model" class="bd-metric-cyan">AWGN / Clean</tspan></text>
          <text id="bdCh1Params" x="232" y="89" class="bd-sub">PL 0.0 dB · Noise 0 σ</text>
        </g>

        <!-- Air Channel UE2 (Wire Label — click to edit channel) -->
        <g class="bd-node bd-wire-node" data-node="air-ue2" id="bdNodeAirUe2">
          <rect x="206" y="236" width="208" height="46" fill="transparent" />
          <circle id="bdLedCh2" cx="222" cy="252" r="3.5" fill="#475569" />
          <text x="232" y="256" class="bd-wire-title">Uu₂ · <tspan id="bdCh2Model" class="bd-metric-purple">AWGN / Clean</tspan></text>
          <text id="bdCh2Params" x="232" y="271" class="bd-sub">PL 0.0 dB · Noise 0 σ</text>
        </g>
        <text id="bdGnbUlNoise" x="310" y="172" text-anchor="middle" class="bd-tiny">UL Ant Noise: 0 σ</text>

        <!-- RU (same height as DU: y=42, height=248) -->
        <g class="bd-node" data-node="gnb-ru">
          <rect x="434" y="42" width="116" height="248" rx="0" class="bd-box bd-box-ran" />
          <circle id="bdLedRu" cx="448" cy="58" r="4.5" fill="#475569" />
          <text x="459" y="62" class="bd-title">RU</text>
          <text x="444" y="79" class="bd-sub">Radio Unit</text>

          <rect x="442" y="96" width="100" height="48" rx="0" class="bd-stack-pill" />
          <text x="492" y="115" text-anchor="middle" class="bd-stack-txt">Band 78 TDD</text>
          <text x="492" y="132" text-anchor="middle" class="bd-stack-txt">24 PRB · 15.36M</text>

          <rect x="442" y="156" width="100" height="40" rx="0" class="bd-subblock" />
          <text x="492" y="173" text-anchor="middle" class="bd-subblock-t">Low-PHY</text>
          <text x="492" y="187" text-anchor="middle" class="bd-tiny">FFT · CP · RFSim</text>

          <text id="bdRuRate" x="492" y="228" text-anchor="middle" class="bd-metric-cyan">0 blk/s</text>
          <text id="bdRuUes" x="492" y="246" text-anchor="middle" class="bd-sub">0 UEs linked</text>
          <text x="492" y="276" text-anchor="middle" class="bd-tiny">Click: RU log</text>
        </g>

        <!-- DU (PHY / MAC / RLC) -->
        <g class="bd-node" data-node="gnb-du">
          <rect x="578" y="42" width="124" height="248" rx="0" class="bd-box bd-box-ran" />
          <circle id="bdLedDu" cx="592" cy="58" r="4.5" fill="#475569" />
          <text x="603" y="62" class="bd-title">DU</text>
          <text x="588" y="79" class="bd-sub">Distributed Unit</text>

          <rect x="588" y="90" width="104" height="40" rx="0" class="bd-subblock" />
          <text x="640" y="107" text-anchor="middle" class="bd-subblock-t">RLC</text>
          <text x="640" y="121" text-anchor="middle" class="bd-tiny">UM / AM Bearers</text>

          <rect x="588" y="138" width="104" height="44" rx="0" class="bd-subblock" />
          <text x="640" y="155" text-anchor="middle" class="bd-subblock-t">NR MAC</text>
          <text x="640" y="170" text-anchor="middle" class="bd-tiny">PF Sched · HARQ</text>

          <rect x="588" y="190" width="104" height="44" rx="0" class="bd-subblock" />
          <text x="640" y="207" text-anchor="middle" class="bd-subblock-t">L1 PHY</text>
          <text x="640" y="222" text-anchor="middle" class="bd-tiny">OFDM · DMRS · LDPC</text>

          <text id="bdDuMeta" x="640" y="256" text-anchor="middle" class="bd-metric">IDLE</text>
          <text x="640" y="276" text-anchor="middle" class="bd-tiny">Click: MAC/PHY log</text>
        </g>

        <!-- gNB-CU-CP -->
        <g class="bd-node" data-node="gnb-cucp">
          <rect x="732" y="42" width="112" height="106" rx="0" class="bd-box bd-box-cp" />
          <circle id="bdLedCucp" cx="746" cy="58" r="4.5" fill="#475569" />
          <text x="757" y="62" class="bd-title">CU-CP</text>
          <text x="742" y="79" class="bd-sub">Control Plane</text>
          <rect x="740" y="88" width="96" height="22" rx="0" class="bd-stack-pill" />
          <text x="788" y="103" text-anchor="middle" class="bd-stack-txt">RRC · NGAP</text>
          <text id="bdCucpMeta" x="742" y="131" class="bd-metric">N2 0 / 0</text>
        </g>

        <!-- gNB-CU-UP -->
        <g class="bd-node" data-node="gnb-cuup">
          <rect x="732" y="184" width="112" height="106" rx="0" class="bd-box bd-box-up" />
          <circle id="bdLedCuup" cx="746" cy="200" r="4.5" fill="#475569" />
          <text x="757" y="204" class="bd-title">CU-UP</text>
          <text x="742" y="221" class="bd-sub">User Plane</text>
          <rect x="740" y="230" width="96" height="22" rx="0" class="bd-stack-pill" />
          <text x="788" y="245" text-anchor="middle" class="bd-stack-txt">SDAP · PDCP</text>
          <text id="bdCuupMeta" x="742" y="273" class="bd-metric">N3 0 / 0</text>
        </g>

        <!-- 5GC AMF + AUSF -->
        <g class="bd-node" data-node="core-amf">
          <rect x="890" y="42" width="142" height="106" rx="0" class="bd-box bd-box-cp" />
          <circle id="bdLedAmf" cx="904" cy="58" r="4.5" fill="#475569" />
          <text x="915" y="62" class="bd-title">AMF + AUSF</text>
          <text x="900" y="79" class="bd-sub">PLMN 208-99 · UDM</text>
          <rect x="898" y="88" width="126" height="22" rx="0" class="bd-stack-pill" />
          <text x="961" y="103" text-anchor="middle" class="bd-stack-txt">5G-AKA · 128-NIA2</text>
          <text id="bdAmfMeta" x="900" y="131" class="bd-metric">IDLE</text>
        </g>

        <!-- 5GC SMF -->
        <g class="bd-node" data-node="core-smf">
          <rect x="1058" y="42" width="120" height="106" rx="0" class="bd-box bd-box-cp" />
          <circle id="bdLedSmf" cx="1072" cy="58" r="4.5" fill="#475569" />
          <text x="1083" y="62" class="bd-title">SMF</text>
          <text x="1068" y="79" class="bd-sub">DNN: internet · QFI 9</text>
          <rect x="1066" y="88" width="104" height="22" rx="0" class="bd-stack-pill" />
          <text x="1118" y="103" text-anchor="middle" class="bd-stack-txt">PDU · IP Pool</text>
          <text id="bdSmfMeta" x="1068" y="131" class="bd-metric">0 sessions</text>
        </g>

        <!-- 5GC UPF -->
        <g class="bd-node" data-node="core-upf">
          <rect x="890" y="184" width="142" height="106" rx="0" class="bd-box bd-box-up" />
          <circle id="bdLedUpf" cx="904" cy="200" r="4.5" fill="#475569" />
          <text x="915" y="204" class="bd-title">UPF</text>
          <text x="900" y="221" class="bd-sub">GTP-U · Hairpin</text>
          <rect x="898" y="230" width="126" height="22" rx="0" class="bd-stack-pill" />
          <text id="bdUpfTeid" x="961" y="245" text-anchor="middle" class="bd-stack-txt">TEID 0x1 / 0x2</text>
          <text id="bdUpfMeta" x="900" y="273" class="bd-metric-purple">Hairpin 0 pkts</text>
        </g>

        <!-- Virtual DN -->
        <g class="bd-node" data-node="core-dn">
          <rect x="1058" y="184" width="120" height="106" rx="0" class="bd-box bd-box-up" />
          <circle id="bdLedDn" cx="1072" cy="200" r="4.5" fill="#475569" />
          <text x="1083" y="204" class="bd-title">Virtual DN</text>
          <text x="1068" y="221" class="bd-sub">10.60.0.1</text>
          <rect x="1066" y="230" width="104" height="22" rx="0" class="bd-stack-pill" />
          <text x="1118" y="245" text-anchor="middle" class="bd-stack-txt">ICMP · UDP :5001</text>
          <text id="bdDnMeta" x="1068" y="273" class="bd-metric">0 rx / 0 tx</text>
        </g>

        <!-- ==================== 7.2x Fronthaul Probe Point (RU <-> DU) ==================== -->
        <g class="bd-probe active" id="bdProbeFh">
          <title>7.2x Fronthaul Tap: RU ↔ DU (DL &amp; UL Scopes)</title>
          <circle cx="564" cy="166" r="12" class="bd-probe-ring" />
          <text x="564" y="169.5" text-anchor="middle" class="bd-probe-txt">FH</text>
        </g>
      </svg>
    `}bindClicks(){var t;this.container.querySelectorAll(".bd-node").forEach(e=>{e.addEventListener("click",()=>{const s=e.dataset.node;s&&(this.setSelected(s),this.onSelect(s))})}),(t=this.q("bdProbeFh"))==null||t.addEventListener("click",e=>{e.stopPropagation(),this.setSelected("gnb-ru"),this.onSelect("gnb-ru")})}setSelected(t){this.selected=t,this.container.querySelectorAll(".bd-node").forEach(e=>{e.classList.toggle("selected",e.dataset.node===t)})}getSelected(){return this.selected}clearPulses(){var t;for(const[e,s]of this.pulseTimers.entries())window.clearTimeout(s),(t=this.q(e))==null||t.classList.remove("active");this.pulseTimers.clear()}triggerPulse(t){const s={n2:"bdPulseN2","dn-ue1":"bdPulseDn1","dn-ue2":"bdPulseDn2",hairpin:"bdPulseHairpin"}[t],n=this.q(s);if(!n)return;n.classList.add("active");const o=this.pulseTimers.get(s);o!==void 0&&window.clearTimeout(o);const r=window.setTimeout(()=>{n.classList.remove("active"),this.pulseTimers.delete(s)},900);this.pulseTimers.set(s,r)}setCallLevel(t){const e=t==="l3"?[]:["ue2","air-ue2","gnb-cucp","gnb-cuup","core-amf","core-smf","core-upf","core-dn"];if(this.container.querySelectorAll(".bd-node").forEach(r=>{const a=r.dataset.node;r.classList.toggle("disabled",e.includes(a))}),t==="l3")return;this.clearPulses();const s=t==="l1-dl"||t==="l1-ul",n=t==="l1-dl"?"DL · PDSCH":t==="l1-ul"?"UL · PUSCH":"TDD · PHY-TEST",o=s?"ok":"cyan";this.setLed("bdLedUe1",o),this.setLed("bdLedCh1",o),this.setLed("bdLedRu",o),this.setLed("bdLedDu",o);for(const r of["bdLedUe2","bdLedCh2","bdLedCucp","bdLedCuup","bdLedAmf","bdLedSmf","bdLedUpf","bdLedDn"])this.setLed(r,"off");this.setStroke("bdLinkUu1",o),this.setStroke("bdLinkFh",o);for(const r of["bdLinkUu2","bdLinkF1c","bdLinkF1u","bdLinkE1","bdLinkN2","bdLinkN3","bdLinkN11","bdLinkN4","bdLinkN6"])this.setStroke(r,"off");this.setText("bdUe1State",s?`L1 ${n}`:"L2 PHY-TEST"),this.setText("bdUe1Rf",s?"Single-link L1 PHY":"RNTI 0x1234 · Static"),this.setText("bdUe2State","BYPASSED"),this.setText("bdUe2Rf","L3 5G SA only"),this.setText("bdCh1Model",s?"L1 Channel Sim":"RFSim SAB"),this.setText("bdCh1Params",s?"AWGN / TDL-A..C":"AWGN · Band 78"),this.setText("bdCh2Model","Bypassed"),this.setText("bdCh2Params","—"),this.setText("bdGnbUlNoise",s?"L1 Direct PHY Mode":"L2 RFSim Loop"),this.setText("bdRuRate",s?"L1 PHY":"RFSim"),this.setText("bdRuUes","1 UE active"),this.setText("bdDuMeta",s?"L1 PHY ONLY":"L1+L2 MAC/HARQ"),this.setText("bdCucpMeta",s?"BYPASSED":"STATIC CFG"),this.setText("bdCuupMeta",s?"BYPASSED":"STATIC CFG"),this.setText("bdAmfMeta","BYPASSED"),this.setText("bdSmfMeta","BYPASSED"),this.setText("bdUpfTeid","BYPASSED"),this.setText("bdUpfMeta","L3 5G SA only"),this.setText("bdDnMeta","BYPASSED")}updateL1(t){const e=t.blerPct>20?"warn":"ok";this.setLed("bdLedUe1",e),this.setLed("bdLedCh1",e),this.setLed("bdLedRu",e),this.setLed("bdLedDu",e),this.setStroke("bdLinkUu1",e),this.setStroke("bdLinkFh",e),this.setText("bdUe1State",t.dir==="dl"?"L1 DL · PDSCH":"L1 UL · PUSCH"),this.setText("bdUe1Rf",`${t.modLabel} · MCS ${t.mcs}`),this.setText("bdCh1Model",t.channelLabel.replace("3GPP ","")),this.setText("bdCh1Params",`SNR ${t.snrDb.toFixed(1)} dB`),this.setText("bdRuRate",t.running?"RUNNING":"PAUSED"),this.setText("bdRuUes","1 PHY link"),this.setText("bdDuMeta",`BLER ${t.blerPct.toFixed(1)}%`)}updateL2(t){const e=t.running?t.linked?"ok":"warn":"off";this.setLed("bdLedUe1",e),this.setLed("bdLedCh1",e),this.setLed("bdLedRu",e),this.setLed("bdLedDu",e),this.setStroke("bdLinkUu1",e),this.setStroke("bdLinkFh",e),this.setText("bdUe1State",t.running?t.linked?"L2 LINKED":"SYNCING":"L2 IDLE"),this.setText("bdUe1Rf",t.ssbText||"RNTI 0x1234 · PHY-TEST"),this.setText("bdCh1Model",t.noiseSigma>0?"AWGN":"Clean"),this.setText("bdCh1Params",`Noise ${t.noiseSigma} σ`),this.setText("bdRuRate",`${t.blkRate} blk/s`),this.setText("bdRuUes",t.linked?"1 UE linked":"0 UEs linked"),this.setText("bdDuMeta",`MCS DL ${t.dlMcs} / UL ${t.ulMcs}`)}update(t){var u,b;const e=Ct(t.ue1State,t.running,!0),s=Ct(t.ue2State,t.running,t.dualUeMode),n=t.running?t.amfState==="NG_SETUP_DONE"?"ok":"warn":"off",o=t.running?t.activeUes>0?"ok":"warn":"off",r=t.running?t.activeUes>0?"ok":"warn":"off",a=n,i=(t.ue1State==="PDU_ACTIVE"?1:0)+(t.dualUeMode&&t.ue2State==="PDU_ACTIVE"?1:0),p=t.running?i>0?"ok":t.amfState==="NG_SETUP_DONE"?"cyan":"warn":"off",c=vt(t.ue1SinrDb,t.running&&t.activeUes>=1),l=vt(t.ue2SinrDb,t.running&&t.dualUeMode&&t.activeUes>=2);this.setLed("bdLedUe1",e),this.setLed("bdLedUe2",s),this.setLed("bdLedCh1",c),this.setLed("bdLedCh2",l),this.setLed("bdLedRu",o),this.setLed("bdLedDu",r),this.setLed("bdLedCucp",a),this.setLed("bdLedCuup",p),this.setLed("bdLedAmf",n),this.setLed("bdLedSmf",i>0?"ok":n),this.setLed("bdLedUpf",t.hairpinPkts>0?"purple":p),this.setLed("bdLedDn",t.dnRxPkts>0?"ok":p),(u=this.q("bdNodeUe2"))==null||u.classList.toggle("disabled",!t.dualUeMode),(b=this.q("bdNodeAirUe2"))==null||b.classList.toggle("disabled",!t.dualUeMode),this.setStroke("bdLinkUu1",c),this.setStroke("bdLinkUu2",t.dualUeMode?l:"off"),this.setStroke("bdLinkFh",o),this.setStroke("bdLinkF1c",a),this.setStroke("bdLinkF1u",p),this.setStroke("bdLinkE1",a),this.setStroke("bdLinkN2",n),this.setStroke("bdLinkN3",p),this.setStroke("bdLinkN11",n),this.setStroke("bdLinkN4",i>0?"ok":"off"),this.setStroke("bdLinkN6",i>0?"ok":"off"),this.setText("bdUe1State",t.running?t.ue1State.replace("_"," "):"IDLE"),this.setText("bdUe1Rf",t.ue1Sinr||"IMSI 2089900007487"),this.setText("bdUe2State",t.dualUeMode?t.running?t.ue2State.replace("_"," "):"IDLE":"DISABLED"),this.setText("bdUe2Rf",t.dualUeMode?t.ue2Sinr||"IMSI 2089900007488":"Single-UE mode"),this.setText("bdCh1Model",t.ue1ChanLabel),this.setText("bdCh1Params",t.ue1ChanParams),this.setText("bdCh2Model",t.dualUeMode?t.ue2ChanLabel:"Disabled"),this.setText("bdCh2Params",t.dualUeMode?t.ue2ChanParams:"—"),this.setText("bdGnbUlNoise",`gNB UL Ant Noise: ${t.gnbUlNoise} σ`),this.setText("bdRuRate",`${t.ruBlkRate} blk/s`),this.setText("bdRuUes",`${t.activeUes} UE${t.activeUes===1?"":"s"} linked`),this.setText("bdDuMeta",t.running?`${t.activeUes} UE · TDD 7D/2U`:"IDLE"),this.setText("bdCucpMeta",`N2 ${t.n2Ul}↑ / ${t.n2Dl}↓`),this.setText("bdCuupMeta",`N3 ${t.n3Ul}↑ / ${t.n3Dl}↓`),this.setText("bdAmfMeta",t.running?t.amfState==="NG_SETUP_DONE"?"NG SETUP ✓":"INIT":"IDLE"),this.setText("bdSmfMeta",`${i} PDU session${i===1?"":"s"}`),this.setText("bdUpfTeid",i>0?`DL ${t.ue1DlTeid?"0x"+t.ue1DlTeid.toString(16).slice(-4):"—"} · ${t.ue2DlTeid?"0x"+t.ue2DlTeid.toString(16).slice(-4):"—"}`:"TEID 0x1 / 0x2"),this.setText("bdUpfMeta",`Hairpin ${t.hairpinPkts} pkts`),this.setText("bdDnMeta",`${t.dnRxPkts} rx / ${t.dnTxPkts} tx`)}}const ue=document.getElementById("app");ue.innerHTML=`
<div class="shell">
  <div class="site-crumb">
    <div class="site-id">
      <a href="https://kavierim.github.io/">kavierim.github.io</a><span class="crumb-sep">/</span><span class="crumb-here">5G-RAN</span>
    </div>
    <a class="site-back" href="https://kavierim.github.io/">← kavierim.github.io</a>
  </div>
  <header class="topbar">
    <div class="mode-tabs" role="tablist" aria-label="Test Call Level">
      <button id="tabL1" class="mode-tab active">L1 · PHY</button>
      <button id="tabL2" class="mode-tab">L2 · MAC/PHY</button>
      <button id="tabL3" class="mode-tab">L3 · 5G SA</button>
    </div>
    <div class="status-bar">
      <div class="pill" id="sabPill" style="display:none"><span id="sabDot" class="dot"></span><span id="sabText">COOP/COEP</span></div>
      <div class="pill"><span id="stateDot" class="dot"></span><span id="stateText">Booting...</span></div>
      <div class="pill"><span id="perfText">— ms/slot</span></div>
      <button id="btnAbout" class="preset" title="About &amp; License">About</button>
    </div>
  </header>

  <!-- Shared 5G NR Architecture Block Diagram across L1 / L2 / L3 -->
  <section class="card sa-diagram-card">
    <div class="scope-header">
      <span class="scope-title" id="bdHeaderTitle">L1 PHY Call · Downlink PDSCH</span>
      <div class="bd-header-right">
        <div id="l1DirToggle" class="mini-toggle" role="tablist" aria-label="L1 Direction">
          <button id="btnL1Dl" class="mini-toggle-btn active">DL · PDSCH</button>
          <button id="btnL1Ul" class="mini-toggle-btn">UL · PUSCH</button>
        </div>
        <div class="sa-bd-legend" id="bdLegend">
          <span class="bd-leg-item"><i class="bd-leg-dot" style="background:#1e4b52"></i>N2</span>
          <span class="bd-leg-item"><i class="bd-leg-dot" style="background:#15803d"></i>N3/N6</span>
          <span class="bd-leg-item"><i class="bd-leg-dot" style="background:#7e22ce"></i>Hairpin</span>
          <span class="bd-leg-item"><i class="bd-leg-dot" style="background:#9b522c"></i>7.2x FH</span>
        </div>
      </div>
    </div>
    <div id="sharedBlockDiagramHost" class="sa-bd-host"></div>
  </section>

  <div id="viewDlsim"></div>
  <div id="viewUlsim" style="display:none"></div>
  <div id="viewRfsim" style="display:none"></div>
  <div id="viewSaCore" style="display:none"></div>
</div>
`;const be=document.getElementById("sabDot"),fe=document.getElementById("sabText"),tt=document.getElementById("stateDot"),et=document.getElementById("stateText"),st=document.getElementById("perfText"),dt=document.getElementById("bdHeaderTitle");window.crossOriginIsolated||(document.getElementById("sabPill").style.display="",be.className="dot err",fe.textContent="No COOP/COEP");let k="l1",A="dl";const Et=document.getElementById("tabL1"),Rt=document.getElementById("tabL2"),At=document.getElementById("tabL3"),ge=document.getElementById("l1DirToggle"),me=document.getElementById("bdLegend"),Mt=document.getElementById("btnL1Dl"),Nt=document.getElementById("btnL1Ul"),wt=document.getElementById("viewDlsim"),It=document.getElementById("viewUlsim"),Bt=document.getElementById("viewRfsim"),$t=document.getElementById("viewSaCore"),Se=new Set(["ue2","air-ue2","gnb-cucp","gnb-cuup","core-amf","core-smf","core-upf","core-dn"]);let F;const V=new pe(document.getElementById("sharedBlockDiagramHost"),d=>{k!=="l3"&&Se.has(d)&&it("l3"),k==="l3"&&F.selectNode(d)},"ue1"),O=new Tt(wt,"dl",{onStatus:(d,t)=>{k!=="l1"||A!=="dl"||(tt.className=`dot ${d}`,et.textContent=t)},onPerf:d=>{k==="l1"&&A==="dl"&&(st.textContent=d)},onDiagramUpdate:d=>{k==="l1"&&A==="dl"&&V.updateL1(d)}}),H=new Tt(It,"ul",{onStatus:(d,t)=>{k!=="l1"||A!=="ul"||(tt.className=`dot ${d}`,et.textContent=t)},onPerf:d=>{k==="l1"&&A==="ul"&&(st.textContent=d)},onDiagramUpdate:d=>{k==="l1"&&A==="ul"&&V.updateL1(d)}}),at=new jt(Bt,d=>{k==="l2"&&V.updateL2(d)});F=new de($t,V);function xe(){const d=k==="l1"?A==="dl"?"l1-dl":"l1-ul":k;V.setCallLevel(d),k==="l1"?dt.textContent=A==="dl"?"L1 PHY Call · Downlink PDSCH":"L1 PHY Call · Uplink PUSCH":k==="l2"?dt.textContent="L2 MAC + PHY Call · PHY-Test":(dt.textContent="L3 5G SA Call · RAN + Mini-5GC",F.refreshDiagram())}function ut(){Et.classList.toggle("active",k==="l1"),Rt.classList.toggle("active",k==="l2"),At.classList.toggle("active",k==="l3"),ge.style.display=k==="l1"?"":"none",me.style.display=k==="l3"?"":"none",Mt.classList.toggle("active",A==="dl"),Nt.classList.toggle("active",A==="ul"),wt.style.display=k==="l1"&&A==="dl"?"":"none",It.style.display=k==="l1"&&A==="ul"?"":"none",Bt.style.display=k==="l2"?"":"none",$t.style.display=k==="l3"?"":"none",xe(),k==="l1"?A==="dl"?(O.ensureBooted(),O.syncTopbar(),O.requestRender()):(H.ensureBooted(),H.syncTopbar(),H.requestRender()):k==="l2"?(tt.className="dot ok",et.textContent="L2 MAC/PHY",st.textContent="gNB + UE",at.requestRender()):(tt.className="dot ok",et.textContent="L3 5G SA",st.textContent="5GC + gNB + UE",F.requestRender())}function it(d){k!==d&&(k==="l1"&&(O.pauseIfActive(),H.pauseIfActive()),d==="l3"&&at.stop(),d==="l2"&&F.stop(),k=d,ut())}function _t(d){A===d&&k==="l1"||(A==="dl"&&O.pauseIfActive(),A==="ul"&&H.pauseIfActive(),A=d,k="l1",ut())}Et.addEventListener("click",()=>it("l1"));Rt.addEventListener("click",()=>it("l2"));At.addEventListener("click",()=>it("l3"));Mt.addEventListener("click",()=>_t("dl"));Nt.addEventListener("click",()=>_t("ul"));document.getElementById("btnAbout").addEventListener("click",()=>Ot());window.addEventListener("resize",()=>{k==="l1"?A==="dl"?O.requestRender():H.requestRender():k==="l2"?at.requestRender():F.requestRender()});window.addEventListener("beforeunload",()=>{at.stop(),F.stop()});ut();
