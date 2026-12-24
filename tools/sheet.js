window.sheet=async function(items,cols=4,px=350,grid=false){let S=document.getElementById('SHEET')||document.body.appendChild(Object.assign(document.createElement('canvas'),{id:'SHEET'}));
S.style='position:fixed;left:0;top:0;z-index:99999;width:100vw';S.width=cols*px;S.height=Math.ceil(items.length/cols)*px;const g=S.getContext('2d');let n=0;
for(const [i,w,d] of items){const c=cars[i],a=Array.isArray(c.fr),[x,y]=w?c.rear:c.front,R=a?(w?c.rr:c.fr)[1]*1.6:c.r*1.2,v=w+1;
const t=freshCanvas();let RR=a?(v===1?c.fr[1]:c.rr[1])*1.42:c.r,W=RR*6.65,cx=x,cy=y-RR*.29;cx=Math.max(W/2,Math.min(c.w-W/2,cx));cy=Math.min(c.h-.246*W,cy);
await render(t,d||data[0],i,v,!d);const s=1712/W,ox=(n%cols)*px,oy=Math.floor(n/cols)*px;
g.drawImage(t,(x-R-cx)*s+856,(y-R-cy)*s+420,2*R*s,2*R*s,ox,oy,px,px);
if(grid){const k=px/(2*R),mx=a?(w?c.rr:c.fr):[c.r*.7,c.r*.7];g.strokeStyle='#0f0';g.lineWidth=1;g.beginPath();g.ellipse(ox+px/2,oy+px/2,mx[0]*k,mx[1]*k,0,0,7);g.stroke();
g.strokeStyle='#f0f';g.beginPath();g.moveTo(ox+px/2-8,oy+px/2);g.lineTo(ox+px/2+8,oy+px/2);g.moveTo(ox+px/2,oy+px/2-8);g.lineTo(ox+px/2,oy+px/2+8);g.stroke()}n++}};
window.D=(m,f,s=17)=>data.find(d=>d.model===m&&d.finish===f&&d.diameter===s);
