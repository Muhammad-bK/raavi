const root=document.documentElement;
const toggle=document.querySelector('#mode');
const dark=()=>root.dataset.mode==='dark';
function button(){
  toggle.setAttribute('aria-label','Switch to '+(dark()?'light':'dark')+' mode');
  toggle.querySelector('svg').innerHTML=dark()?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>':'<path d="M20 14A9 9 0 0 1 10 4 8.5 8.5 0 1 0 20 14Z"/>';
}
button();
toggle.onclick=()=>{
  root.dataset.mode=dark()?'light':'dark';
  try{localStorage.raaviMode=root.dataset.mode}catch(e){}
  button(); landscape();
};
const copy=document.querySelector('#copy');
if(copy)copy.onclick=async()=>{
  const link=new URL(copy.dataset.link,location.href).href;
  try{
    await navigator.clipboard.writeText(link);
    copy.nextElementSibling.textContent='Link copied';
    setTimeout(()=>copy.nextElementSibling.textContent='',1800);
  }catch(e){prompt('Copy entry link',link)}
};

// Draw a repeatable river landscape at the banner's own aspect ratio.
const canvas=document.querySelector('canvas');
function landscape(){
  if(!canvas)return;
  const mobile=innerWidth<=720, night=dark();
  const W=canvas.width=Math.min(3000,canvas.clientWidth*2),H=canvas.height=canvas.clientHeight*2;
  const c=canvas.getContext('2d'), x=W*(mobile?.777:.732), y=H*(mobile?.54:.38);
  let seed=105;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const grad=c.createLinearGradient(0,0,0,H);
  const stops=night?['#0d2028','#223947','#665363','#142d3c']:['#faf9f5','#f7eedf','#ffdbb0','#82aaab'];
  [0,.38,.76,1].forEach((t,i)=>grad.addColorStop(t,stops[i]));
  c.fillStyle=grad;c.fillRect(0,0,W,H);
  if(night)for(let i=0;i<130;i++){
    c.fillStyle='rgba(255,244,218,'+rand()*.65+')';c.fillRect(rand()*W,rand()*H*.67,2,2);
  }
  const r=Math.min(H*.153,W*.105);
  c.fillStyle=night?'#ffe3ac':'#f46b39';
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  // Distant ridges fall into the valley, with noise at several scales.
  const colors=night?['#594c5a','#404656','#2d404f','#1f3645','#132c39','#0b1e2b']:['#e9b995','#d09878','#98a8a1','#67918e','#396d72','#123f49'];
  const paths=[
  [.81,.78,.75,.66,.57,.45,.57,.60,.44,.28,.16],
  [.76,.77,.78,.71,.67,.59,.63,.66,.57,.42,.34],
  [.69,.73,.77,.73,.69,.64,.71,.69,.62,.56,.45],
  [.66,.77,.80,.77,.74,.72,.74,.755,.68,.63,.52],
  [.72,.79,.84,.83,.80,.78,.79,.78,.74,.69,.60],
  [.77,.84,.90,.94,.98,1.03,1.12,.93,.84,.77,.68]];
  const base=mobile?.37:0;
  const Y=t=>H*(base+(1-base)*t);
  paths.forEach((points,k)=>{
    const layers=[6,14,30,65,141,320,680].map(n=>Array.from({length:n+2},()=>rand()-.5));
    c.beginPath();c.moveTo(0,H);
    for(let i=0;i<=W;i++){
      const t=i/W,u=t*10,j=Math.min(9,Math.floor(u));
      let z=points[j]+(points[j+1]-points[j])*(u-j);
      layers.forEach((layer,l)=>{
        const v=t*(layer.length-2),q=Math.floor(v);
        z+=(layer[q]+(layer[q+1]-layer[q])*(v-q))*.126*Math.pow(.57,l);
      });
      c.lineTo(i,Y(k===5?z:Math.min(z,.806)));
    }
    const floor=[.806,.806,.806,.806,.806,1][k];
    c.lineTo(W,Y(floor));c.lineTo(0,Y(floor));c.closePath();
    c.fillStyle=colors[k];c.fill();
    if(k===4){
      for(let i=0;i<2400;i++){
        const d=rand(),left=rand()*W;
        c.fillStyle=Math.abs(left-x)<r*(.15+rand()*.85)?'#fff3cb99':(rand()<.5?'#ffffff33':'#17485a24');
        c.fillRect(left,Y(.806+.194*d),W*rand()*.024,rand()*2);
      }
    }
  });
  // Small swifts in the open sky.
  c.strokeStyle=night?'#edd4b3':'#243638';c.lineWidth=2.4;
  for(const [a,b,size] of [[-1.6,-.26,.15],[-2.15,-.58,.12],[-2.68,-.19,.085],[-1.85,.13,.08],[-3.13,-.41,.07]]){
    const l=x+a*r,m=y+b*r+(mobile?32:0),s=r*size;
    c.beginPath();c.moveTo(l-s,m-s*.38);c.quadraticCurveTo(l-s*.3,m-s*.35,l,m+s*.28);c.quadraticCurveTo(l+s*.36,m-s*.48,l+s,m-s*.6);c.stroke();
  }
  const img=c.getImageData(0,0,W,H),data=img.data;
  for(let i=0;i<data.length;i+=4){
    const grain=(rand()-.5)*24;
    for(let j=0;j<3;j++)data[i+j]+=grain;
  }
  c.putImageData(img,0,0);
}
if(canvas)new ResizeObserver(landscape).observe(canvas);
