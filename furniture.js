// Furniture models shared by index.html (room designs) and choose.html (furniture chooser).
// Furn(THREE, M) returns builders. Each builder returns a THREE.Group standing on the floor,
// centred on the origin, facing +z (a person sitting looks toward +z; backs and wall sides are at -z).
// M is the page's material set; colours are read live, so a palette change recolours every model.

// Which furniture each room design uses (design number = index + 1). choose.html uses this to
// show where a piece appears and to suggest the design that best matches a shortlist.
window.KITS=[
{n:'Dine by the kitchen',sofa:'track',arm:'slipper',coffee:'round',table:'leg4',chair:'uphol',store:'credenza'},
{n:'Fireside lounge',sofa:'slip',arm:'sling',coffee:'rect',table:'oval',chair:'spindle',store:'floating'},
{n:'Two rooms in one',sofa:'mid',arm:'lounge',coffee:'oval',table:'round',chair:'shell',store:'credenza'},
{n:'Long kitchen table',sofa:'low',arm:'rattan',coffee:'nest',table:'trestle',chair:'cane',store:'rattan'},
{n:'Facing sofas',sofa:'chester',arm:'wing',coffee:'ottoman',table:'pedestal',chair:'uphol',store:'credenza'},
{n:'Home-office corner',sofa:'track',arm:'barrel',coffee:'rect',table:'round',chair:'uphol',store:'floating'},
{n:'Library wall',sofa:'curved',arm:'wing',coffee:'round',table:'leg4',chair:'spindle',store:'credenza'},
{n:'Built for hosting',sofa:'slip',arm:'barrel',coffee:'rect',table:'extend',chair:'cane',store:'credenza'},
{n:'Guest nook',sofa:'low',arm:'rattan',coffee:'rect',table:'round',chair:'cane',store:'rattan'},
{n:'Open middle',sofa:'track',arm:'sling',coffee:'glass',table:'trestle',chair:'cafe',store:'floating'},
// mixed designs: a list means the design mixes several shapes of that type
{n:'Mixed eight around the fire',sofa:['track','slip'],arm:['barrel','wing'],coffee:'ottoman',table:'leg4',chair:'spindle',store:'credenza'},
{n:'Facing sofas for eight',sofa:['chester','track'],arm:['barrel','slipper'],coffee:'oval',table:'leg4',chair:'uphol',store:'credenza'},
{n:'Modular corner for eight',sofa:'low',arm:['rattan','sling'],coffee:'round',table:'trestle',chair:'cane',store:'credenza'},
{n:'Feng shui',sofa:'slip',arm:'barrel',coffee:'round',table:'round',chair:'uphol',store:'credenza'},
{n:'TV on the right wall',sofa:'slip',arm:'barrel',coffee:'round',table:'round',chair:'uphol',store:'credenza'},
{n:'L-sofa facing the TV',sofa:'track',arm:'barrel',coffee:'round',table:'round',chair:'cane',store:'credenza'},
{n:'TV on the far wall',sofa:'slip',arm:'barrel',coffee:'round',table:'round',chair:'uphol',store:'credenza'}
];

window.Furn=function(THREE,M){
const L=c=>new THREE.MeshLambertMaterial({color:c});
M.cane=M.cane||new THREE.MeshLambertMaterial({color:0xC9A86A,side:THREE.DoubleSide});
M.leather=M.leather||L(0x6B4A32);
M.glass=M.glass||new THREE.MeshLambertMaterial({color:0xBFD3D6,transparent:true,opacity:0.35});
M.ott=M.ott||L(0xA88F72);
const G=()=>new THREE.Group();
// box: y is the bottom; cyl/ball: y is the centre
function box(g,w,h,d,x,y,z,m,rx=0,ry=0,rz=0){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y+h/2,z);b.rotation.set(rx,ry,rz);g.add(b);return b}
function cyl(g,rt,rb,h,x,y,z,m,rx=0,rz=0,seg=24){const c=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m);c.position.set(x,y,z);c.rotation.set(rx,0,rz);g.add(c);return c}
function ball(g,r,x,y,z,m,sx=1,sy=1,sz=1){const s=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),m);s.position.set(x,y,z);s.scale.set(sx,sy,sz);g.add(s);return s}
// ring sector of height h, bulging toward -z; the circle's centre sits at z=cz
function arc(g,rO,rI,th,h,y,cz,m){const s=new THREE.Shape(),n=28;
for(let i=0;i<=n;i++){const a=-th/2+th*i/n,p=[rO*Math.sin(a),rO*Math.cos(a)];i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1])}
for(let i=n;i>=0;i--){const a=-th/2+th*i/n;s.lineTo(rI*Math.sin(a),rI*Math.cos(a))}
const e=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:28}),m);e.rotation.x=-Math.PI/2;e.position.set(0,y,cz);g.add(e);return e}
// four legs; splay > 0 tilts them outward at the bottom
function legs(g,w,d,h,m,r=0.02,inset=0.06,splay=0){[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>cyl(g,r,r*0.7,h,a*(w/2-inset),h/2,b*(d/2-inset),m,-b*splay,a*splay))}
function pillows(g,len,dep,y){box(g,0.4,0.36,0.13,-len*0.22,y,-dep/2+0.3,M.c1,-0.2);box(g,0.4,0.36,0.13,len*0.22,y,-dep/2+0.3,M.c2,-0.2)}
function seat(g,y){g.userData.seat=y;return g}

const sofa={
track(len=2.2,dep=0.9){const g=G(),u=M.sofa,aw=0.14,iw=len-2*aw;legs(g,len,dep,0.14,M.metal,0.018,0.08);
box(g,len,0.24,dep,0,0.14,0,u);box(g,aw,0.36,dep,-len/2+aw/2,0.38,0,u);box(g,aw,0.36,dep,len/2-aw/2,0.38,0,u);
box(g,iw,0.4,0.2,0,0.38,-dep/2+0.1,u);[-1,1].forEach(s=>box(g,iw/2-0.01,0.12,dep-0.22,s*iw/4,0.38,0.1,u));pillows(g,len,dep,0.5);return seat(g,0.5)},
mid(len=2.1,dep=0.85){const g=G(),u=M.sofa;legs(g,len,dep,0.22,M.wood,0.022,0.12,0.12);
box(g,len,0.14,dep,0,0.22,0,u);box(g,len-0.12,0.12,dep-0.2,0,0.36,0.07,u);
for(let i=0;i<3;i++){const w=(len-0.14)/3;box(g,w-0.02,0.42,0.15,-len/2+0.07+w*(i+0.5),0.36,-dep/2+0.12,u,-0.14)}
box(g,0.07,0.22,dep-0.1,-len/2+0.035,0.36,0,u);box(g,0.07,0.22,dep-0.1,len/2-0.035,0.36,0,u);pillows(g,len,dep,0.48);return seat(g,0.48)},
curved(len=2.3,dep=0.9){const g=G(),u=M.sofa,th=1.55,rO=len/2/Math.sin(th/2),cz=rO-dep/2;
arc(g,rO-0.06,rO-dep+0.06,th,0.08,0,cz,M.dark);arc(g,rO,rO-dep,th,0.36,0.08,cz,u);arc(g,rO,rO-0.22,th,0.4,0.44,cz,u);
box(g,0.4,0.34,0.13,-0.45,0.46,-dep/2+0.32,M.c1,-0.2,0.25);box(g,0.4,0.34,0.13,0.45,0.46,-dep/2+0.32,M.c2,-0.2,-0.25);return seat(g,0.44)},
chester(len=2.1,dep=0.9){const g=G(),u=M.sofa,aw=0.25;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>cyl(g,0.035,0.025,0.1,a*(len/2-0.08),0.05,b*(dep/2-0.08),M.wood));
box(g,len,0.32,dep,0,0.1,0,u);box(g,len-2*aw,0.1,dep-0.26,0,0.42,0.1,u);
[-1,1].forEach(s=>{box(g,aw,0.22,dep,s*(len/2-aw/2),0.42,0,u);cyl(g,0.13,0.13,dep,s*(len/2-aw/2),0.66,0,u,Math.PI/2)});
box(g,len-2*aw,0.22,0.26,0,0.42,-dep/2+0.13,u);cyl(g,0.13,0.13,len,0,0.66,-dep/2+0.13,u,0,Math.PI/2);
for(let i=0;i<7;i++)for(let j=0;j<2;j++)ball(g,0.016,-len/2+aw+0.12+i*(len-2*aw-0.24)/6,0.5+j*0.1,-dep/2+0.265,M.dark);return seat(g,0.52)},
low(len=2.4,dep=1.05){const g=G(),u=M.sofa,w=len/3;box(g,len-0.1,0.03,dep-0.1,0,0,0,M.dark);box(g,len,0.2,dep,0,0.03,0,u);
for(let i=0;i<3;i++){const x=-len/2+w*(i+0.5);box(g,w-0.03,0.15,dep-0.32,x,0.23,0.14,u);box(g,w-0.08,0.48,0.28,x,0.2,-dep/2+0.17,u,-0.25)}
box(g,0.45,0.4,0.14,-len*0.25,0.36,-dep/2+0.42,M.c1,-0.3);box(g,0.45,0.4,0.14,len*0.25,0.36,-dep/2+0.42,M.c2,-0.3);return seat(g,0.38)},
slip(len=2.2,dep=0.95){const g=G(),u=M.sofa,aw=0.22;box(g,len,0.4,dep,0,0,0,u);
[-1,1].forEach(s=>{box(g,aw,0.16,dep,s*(len/2-aw/2),0.4,0,u);cyl(g,0.12,0.12,dep,s*(len/2-aw/2),0.6,0,u,Math.PI/2)});
box(g,len-2*aw,0.3,0.2,0,0.4,-dep/2+0.1,u);[-1,1].forEach(s=>{box(g,(len-2*aw)/2-0.02,0.12,dep-0.24,s*(len-2*aw)/4,0.4,0.1,u);ball(g,0.33,s*(len-2*aw)/4,0.75,-dep/2+0.3,u,1.25,0.8,0.42)});
pillows(g,len,dep,0.52);return seat(g,0.52)}
};

const arm={
wing(){const g=G(),u=M.chair;legs(g,0.8,0.85,0.15,M.wood,0.025,0.08);box(g,0.8,0.28,0.85,0,0.15,0,u);box(g,0.56,0.1,0.65,0,0.43,0.08,u);
[-1,1].forEach(s=>{box(g,0.12,0.22,0.78,s*0.34,0.43,0.03,u);box(g,0.1,0.42,0.32,s*0.33,0.66,-0.24,u,0,-s*0.3)});box(g,0.8,0.72,0.15,0,0.43,-0.36,u,-0.06);
box(g,0.32,0.28,0.12,0,0.53,-0.24,M.c1,-0.15);return seat(g,0.53)},
barrel(){const g=G(),u=M.chair;cyl(g,0.36,0.33,0.06,0,0.03,0,M.dark);cyl(g,0.38,0.38,0.36,0,0.24,0,u);arc(g,0.43,0.32,4.3,0.38,0.42,0,u);cyl(g,0.34,0.34,0.08,0,0.46,0.02,u);
box(g,0.32,0.26,0.11,0,0.5,-0.2,M.c1,-0.15);return seat(g,0.5)},
lounge(){const g=G(),w=M.wood,l=M.leather;for(let i=0;i<5;i++){const a=i*2*Math.PI/5,b=box(g,0.36,0.03,0.05,Math.sin(a)*0.16,0.02,Math.cos(a)*0.16,M.metal);b.rotation.y=a+Math.PI/2}
cyl(g,0.03,0.03,0.3,0,0.17,0,M.metal);box(g,0.76,0.06,0.7,0,0.32,0.04,w,-0.08);box(g,0.62,0.1,0.6,0,0.38,0.05,l,-0.08);
box(g,0.76,0.62,0.06,0,0.42,-0.36,w,-0.38);box(g,0.62,0.52,0.1,0,0.47,-0.3,l,-0.38);[-1,1].forEach(s=>box(g,0.06,0.05,0.55,s*0.37,0.58,0.02,w));
cyl(g,0.025,0.025,0.25,0,0.13,0.85,M.metal);cyl(g,0.25,0.28,0.03,0,0.015,0.85,M.metal);box(g,0.6,0.06,0.48,0,0.26,0.85,w);box(g,0.54,0.1,0.42,0,0.31,0.85,l);return seat(g,0.45)},
slipper(){const g=G(),u=M.chair;legs(g,0.62,0.7,0.12,M.metal,0.015,0.06);box(g,0.62,0.26,0.7,0,0.12,0,u);box(g,0.62,0.58,0.14,0,0.38,-0.28,u,-0.12);
box(g,0.32,0.28,0.12,0,0.43,-0.15,M.c1,-0.15);return seat(g,0.38)},
rattan(){const g=G();const t=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.035,8,28),M.cane);t.rotation.x=Math.PI/2;t.position.y=0.04;g.add(t);
cyl(g,0.2,0.3,0.3,0,0.2,0,M.cane,0,0,20);const b=new THREE.Mesh(new THREE.SphereGeometry(0.55,28,14,0,Math.PI*2,Math.PI/2,Math.PI/2),M.cane);b.position.set(0,0.72,0);b.rotation.x=-0.45;g.add(b);
ball(g,0.42,0,0.4,0.05,M.c2,1,0.22,1);ball(g,0.2,0,0.62,-0.22,M.c1,1,0.6,0.4);return seat(g,0.45)},
sling(){const g=G(),w=M.wood,l=M.leather;[-1,1].forEach(s=>{cyl(g,0.022,0.022,0.62,s*0.32,0.31,0.3,w);cyl(g,0.022,0.022,0.86,s*0.32,0.43,-0.3,w,0.25);box(g,0.04,0.04,0.66,s*0.32,0.55,0,w)});
box(g,0.6,0.025,0.6,0,0.3,0.03,l,0.15);box(g,0.6,0.62,0.025,0,0.33,-0.3,l,-0.32);box(g,0.62,0.03,0.04,0,0.06,0.3,w);return seat(g,0.36)}
};

const coffee={
rect(w=1.1,d=0.6){const g=G();box(g,w,0.05,d,0,0.37,0,M.wood);legs(g,w,d,0.37,M.wood,0.025,0.05);box(g,w-0.1,0.02,d-0.1,0,0.12,0,M.wood);return g},
round(w=0.9,d=0.9){const g=G(),r=Math.min(w,d)/2;cyl(g,r,r,0.05,0,0.395,0,M.wood,0,0,36);cyl(g,0.12,0.22,0.37,0,0.185,0,M.wood);return g},
oval(w=1.2,d=0.7){const g=G();const a=cyl(g,0.5,0.5,0.06,0,0.39,0,M.stone,0,0,40);a.scale.set(w,1,d);const b=cyl(g,0.5,0.5,0.36,0,0.18,0,M.stone,0,0,40);b.scale.set(w*0.55,1,d*0.5);return g},
nest(w=0.9,d=0.9){const g=G(),r=Math.min(w,d)/2-0.03;cyl(g,r,r,0.03,-0.08,0.4,-0.05,M.wood,0,0,36);for(let i=0;i<3;i++){const a=i*2*Math.PI/3;cyl(g,0.012,0.012,0.4,-0.08+Math.sin(a)*(r-0.06),0.2,-0.05+Math.cos(a)*(r-0.06),M.metal)}
const s=r*0.65;cyl(g,s,s,0.03,r*0.6,0.32,r*0.6,M.c2,0,0,36);for(let i=0;i<3;i++){const a=i*2*Math.PI/3+0.5;cyl(g,0.012,0.012,0.32,r*0.6+Math.sin(a)*(s-0.05),0.16,r*0.6+Math.cos(a)*(s-0.05),M.metal)}return g},
ottoman(w=1.0,d=0.7){const g=G();legs(g,w,d,0.06,M.wood,0.02,0.06);box(g,w,0.34,d,0,0.06,0,M.ott);box(g,0.45,0.03,0.32,0.12,0.4,0,M.wood);return g},
glass(w=1.1,d=0.6){const g=G();[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>box(g,0.02,0.38,0.02,a*(w/2-0.01),0,b*(d/2-0.01),M.metal));
[-1,1].forEach(s=>{box(g,w,0.02,0.02,0,0.37,s*(d/2-0.01),M.metal);box(g,0.02,0.02,d,s*(w/2-0.01),0.37,0,M.metal);box(g,w,0.02,0.02,0,0.06,s*(d/2-0.01),M.metal)});
box(g,w,0.012,d,0,0.39,0,M.glass);box(g,w-0.04,0.012,d-0.04,0,0.07,0,M.glass);return g}
};

const table={
leg4(len=1.8,dep=0.9){const g=G();box(g,len,0.04,dep,0,0.72,0,M.wood);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>box(g,0.06,0.72,0.06,a*(len/2-0.08),0,b*(dep/2-0.08),M.wood));box(g,len-0.2,0.08,0.03,0,0.64,-dep/2+0.09,M.wood);box(g,len-0.2,0.08,0.03,0,0.64,dep/2-0.09,M.wood);return g},
trestle(len=1.8,dep=0.9){const g=G();box(g,len,0.05,dep,0,0.71,0,M.wood);[-1,1].forEach(s=>{const x=s*(len/2-0.3);box(g,0.09,0.62,0.09,x,0.05,0,M.wood);box(g,0.09,0.05,dep-0.12,x,0,0,M.wood);box(g,0.09,0.05,dep-0.2,x,0.66,0,M.wood)});box(g,len-0.6,0.06,0.06,0,0.3,0,M.wood);return g},
pedestal(len=1.8,dep=0.9){const g=G();box(g,len,0.04,dep,0,0.72,0,M.wood);[-1,1].forEach(s=>{const x=s*len/4;cyl(g,0.07,0.11,0.68,x,0.38,0,M.wood);box(g,0.1,0.05,dep-0.25,x,0,0,M.wood);box(g,0.5,0.05,0.1,x,0,0,M.wood)});return g},
oval(len=1.8,dep=0.9){const g=G();const t=cyl(g,0.5,0.5,0.04,0,0.74,0,M.wood,0,0,48);t.scale.set(len,1,dep);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>cyl(g,0.025,0.018,0.72,a*(len/2-0.3),0.36,b*(dep/2-0.15),M.wood,-b*0.08,a*0.08));return g},
extend(len=1.8,dep=0.9){const g=table.leg4(len,dep);box(g,0.45,0.042,dep+0.002,0,0.719,0,M.c2);return g},
round(r=0.6){const g=G();cyl(g,r,r,0.04,0,0.74,0,M.wood,0,0,48);cyl(g,0.06,0.09,0.7,0,0.37,0,M.wood);cyl(g,0.3,0.32,0.04,0,0.02,0,M.wood,0,0,36);return g}
};

const chair={
spindle(){const g=G();legs(g,0.46,0.44,0.43,M.wood,0.018,0.05,0.07);box(g,0.46,0.04,0.44,0,0.43,0,M.wood);box(g,0.46,0.05,0.04,0,0.84,-0.2,M.wood);
for(let i=0;i<5;i++)cyl(g,0.01,0.01,0.38,-0.16+i*0.08,0.66,-0.2,M.wood);cyl(g,0.014,0.014,0.42,-0.22,0.67,-0.2,M.wood);cyl(g,0.014,0.014,0.42,0.22,0.67,-0.2,M.wood);return g},
uphol(){const g=G(),u=M.chair;legs(g,0.48,0.5,0.4,M.dark,0.015,0.04);box(g,0.48,0.08,0.5,0,0.4,0,u);box(g,0.48,0.52,0.08,0,0.44,-0.21,u,-0.05);return g},
cane(){const g=G();legs(g,0.46,0.46,0.43,M.wood,0.018,0.03);box(g,0.46,0.035,0.46,0,0.43,0,M.cane);box(g,0.46,0.03,0.46,0,0.41,0,M.wood);
box(g,0.4,0.32,0.012,0,0.52,-0.21,M.cane);[-1,1].forEach(s=>box(g,0.03,0.46,0.03,s*0.215,0.43,-0.21,M.wood));box(g,0.46,0.04,0.03,0,0.85,-0.21,M.wood);return g},
cafe(){const g=G();[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>cyl(g,0.01,0.01,0.45,a*0.15,0.225,b*0.15,M.metal,-b*0.1,a*0.1));cyl(g,0.21,0.21,0.03,0,0.46,0,M.wood,0,0,28);
const h=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.012,8,24,Math.PI),M.metal);h.position.set(0,0.6,-0.18);g.add(h);cyl(g,0.012,0.012,0.14,-0.17,0.54,-0.18,M.metal);cyl(g,0.012,0.012,0.14,0.17,0.54,-0.18,M.metal);return g},
shell(){const g=G();legs(g,0.46,0.44,0.43,M.wood,0.018,0.05,0.05);box(g,0.46,0.035,0.44,0,0.43,0,M.wood);box(g,0.42,0.03,0.4,0,0.465,0.01,M.chair);arc(g,0.3,0.27,2.3,0.22,0.64,0.08,M.wood);
cyl(g,0.016,0.016,0.2,-0.17,0.56,-0.17,M.wood);cyl(g,0.016,0.016,0.2,0.17,0.56,-0.17,M.wood);return g},
armdin(){const g=G(),u=M.chair;legs(g,0.56,0.54,0.4,M.wood,0.02,0.04);box(g,0.56,0.08,0.54,0,0.4,0,u);arc(g,0.32,0.24,3.6,0.3,0.48,0.06,u);return g}
};

function storeBody(len,h,d,legH,front){const g=G();if(legH)legs(g,len,d,legH,M.metal,0.015,0.06);box(g,len,h-legH,d,0,legH,0,M.wood);
const n=Math.max(2,Math.round(len/0.6));for(let i=1;i<n;i++)box(g,0.006,h-legH-0.06,0.004,-len/2+i*len/n,legH+0.03,d/2,M.dark);
if(front)for(let i=0;i<n;i++)box(g,len/n-0.06,h-legH-0.1,0.006,-len/2+(i+0.5)*len/n,legH+0.05,d/2+0.002,front);return g}
const store={
credenza(len=1.8,h=0.6,d=0.45){return storeBody(len,h,d,0.16)},
floating(len=1.8,h=0.45,d=0.4){const g=G();box(g,len,0.3,d,0,h-0.3,0,M.wood);box(g,len-0.04,0.004,0.004,0,h-0.15,d/2,M.dark);return g},
rattan(len=1.8,h=0.7,d=0.45){return storeBody(len,h,d,0.12,M.cane)},
open(len=1.8,h=0.55,d=0.4){const g=G();box(g,len,0.04,d,0,h-0.04,0,M.wood);box(g,len,0.04,d,0,0.06,0,M.wood);[-1,0,1].forEach(s=>box(g,0.04,h-0.1,d,s*(len/2-0.02),0.06,0,M.wood));
for(let k=0;k<len/0.35-1;k++)if(k%3)box(g,0.25,0.2,d-0.1,-len/2+0.2+k*0.35,0.1,0,(k%2)?M.book1||M.c1:M.book2||M.c2);return g},
tall(len=1.6,h=2.0,d=0.35){const g=G();box(g,len,h,0.02,0,0,-d/2+0.01,M.wood);[-1,1].forEach(s=>box(g,0.03,h,d,s*len/2,0,0,M.wood));
for(let y=0,r=0;y<h;y+=0.38,r++){box(g,len,0.025,d,0,y,0,M.wood);if(y+0.3<h)for(let k=0;k<len/0.5-1;k++)if((k+r)%3)box(g,0.3,0.26,d-0.08,-len/2+0.3+k*0.5,y+0.025,0.02,(k%2)?M.book1||M.c1:M.book2||M.c2)}return g},
wall(len=2.4,h=2.2,d=0.4){const g=G();box(g,len,0.5,d,0,0,0,M.wood);box(g,len,0.45,d,0,h-0.45,0,M.wood);[-1,1].forEach(s=>box(g,0.45,h-0.95,d,s*(len/2-0.225),0.5,0,M.wood));box(g,len-0.9,h-0.95,0.02,0,0.5,-d/2+0.01,M.dark);return g}
};
return {sofa,arm,coffee,table,chair,store};
};
