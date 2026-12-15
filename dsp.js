/* Ses benzerliği: MFCC + DTW. Orijinal ile taklidin tersini karşılaştırır. */
(function(G){
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
 for(let l=2;l<=n;l<<=1){const a=-2*Math.PI/l,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=l){let cr=1,ci=0;for(let k=0;k<l/2;k++){const p=i+k,q=p+l/2,tr=re[q]*cr-im[q]*ci,ti=re[q]*ci+im[q]*cr;re[q]=re[p]-tr;im[q]=im[p]-ti;re[p]+=tr;im[p]+=ti;const nr=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=nr}}}}
function mfcc(x,sr){
 const N=1<<Math.round(Math.log2(sr*.025)),hop=Math.round(sr*.01),NB=26,NC=13,half=N/2;
 const mel=f=>2595*Math.log10(1+f/700),imel=m=>700*(Math.pow(10,m/2595)-1);
 const lo=mel(100),hi=mel(Math.min(7000,sr/2)),pts=[];for(let i=0;i<NB+2;i++)pts.push(Math.floor(imel(lo+(hi-lo)*i/(NB+1))*N/sr));
 const win=new Float32Array(N);for(let i=0;i<N;i++)win[i]=.54-.46*Math.cos(2*Math.PI*i/(N-1));
 const out=[],re=new Float32Array(N),im=new Float32Array(N),e=new Float32Array(NB);
 for(let s=0;s+N<=x.length;s+=hop){
  let en=0;for(let i=0;i<N;i++){re[i]=(x[s+i]-.97*(x[s+i-1]||0))*win[i];im[i]=0;en+=x[s+i]*x[s+i]}
  fft(re,im);
  for(let b=0;b<NB;b++){let a=0;const l=pts[b],c=pts[b+1],r=pts[b+2];for(let k=l;k<r&&k<half;k++){const w=k<c?(k-l)/Math.max(1,c-l):(r-k)/Math.max(1,r-c);a+=w*(re[k]*re[k]+im[k]*im[k])}e[b]=Math.log(a+1e-6)}
  const v=new Float32Array(NC-1);for(let c=1;c<NC;c++){let a=0;for(let b=0;b<NB;b++)a+=e[b]*Math.cos(Math.PI*c*(b+.5)/NB);v[c-1]=a}
  v.en=en/N;out.push(v)}
 // sessiz kareleri at, sonra katsayı başına ortalama/varyans normalizasyonu
 const mx=Math.max(1e-9,...out.map(v=>v.en)),F=out.filter(v=>v.en>mx*.003);
 for(let c=0;c<NC-1;c++){let m=0,q=0;F.forEach(v=>m+=v[c]);m/=F.length||1;F.forEach(v=>q+=(v[c]-m)**2);const sd=1;F.forEach(v=>v[c]=(v[c]-m)/sd)}
 const L=F.length;return F.map((v,i)=>{const a=F[Math.max(0,i-2)],b=F[Math.min(L-1,i+2)],o=new Float32Array(v.length*2);o.set(v);for(let c=0;c<v.length;c++)o[v.length+c]=(b[c]-a[c])*.5;return o})
 return F}
function cosd(a,b){let p=0,x=0,y=0;for(let k=0;k<a.length;k++){p+=a[k]*b[k];x+=a[k]*a[k];y+=b[k]*b[k]}return 1-p/Math.sqrt(x*y+1e-9)}
function cosd(a,b){let p=0,x=0,y=0;for(let k=0;k<a.length;k++){p+=a[k]*b[k];x+=a[k]*a[k];y+=b[k]*b[k]}return 1-p/Math.sqrt(x*y+1e-9)}
function dtw(A,B){const n=A.length,m=B.length,band=Math.max(8,Math.ceil(Math.max(n,m)*.3));let prev=new Float64Array(m+1).fill(Infinity),cur=new Float64Array(m+1);prev[0]=0;
 for(let i=1;i<=n;i++){cur.fill(Infinity);const jc=Math.round(i*m/n);for(let j=Math.max(1,jc-band);j<=Math.min(m,jc+band);j++){const a=A[i-1],b=B[j-1];let d=0;for(let k=0;k<a.length;k++)d+=(a[k]-b[k])**2;d=cosd(a,b);cur[j]=d+Math.min(prev[j],cur[j-1],prev[j-1])}[prev,cur]=[cur,prev]}
 return prev[m]/(n+m)}
function similarity(o,a,sr){const A=mfcc(o,sr),B=mfcc(a,sr);if(A.length<8||B.length<8)return{score:0};
 const d=dtw(A,B),bad=(dtw(A,A.slice().reverse())+dtw(B,B.slice().reverse()))/2,r=Math.min(A.length,B.length)/Math.max(A.length,B.length);
 const ratio=d/bad;let s=Math.min(1,Math.max(0,(1-ratio)/.5));s=Math.sqrt(s)*(.75+.25*r);return{score:Math.round(s*100),ratio}}
G.DSP={mfcc,dtw,similarity};
})(typeof window!=='undefined'?window:globalThis);
